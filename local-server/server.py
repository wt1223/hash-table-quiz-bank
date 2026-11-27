"""網頁截圖 OCR 伺服器（RapidOCR / PaddleOCR PP-OCRv5 引擎）。
原生支援繁體中文、簡體中文、英文與日文，針對深色模式網頁截圖自動反相最佳化，
同時支援本機執行與雲端容器部署（可直接於根路徑提供題庫 index.html）。
"""

import base64
import io
import json
import os
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

import numpy as np
from PIL import Image, ImageOps

try:
    from rapidocr import EngineType, LangRec, ModelType, OCRVersion, RapidOCR

    USE_RAPIDOCR_V3 = True
except ImportError:
    from rapidocr_onnxruntime import RapidOCR

    USE_RAPIDOCR_V3 = False

try:
    from opencc import OpenCC
    TO_TRADITIONAL = OpenCC("s2t")
except ImportError:
    TO_TRADITIONAL = None

HOST = os.environ.get("HOST", "127.0.0.1")
PORT = int(os.environ.get("PORT", "8765"))
INDEX_HTML_PATH = Path(__file__).resolve().parent.parent / "index.html"

if USE_RAPIDOCR_V3:
    print("正在初始化 RapidOCR（PaddleOCR PP-OCRv5）繁中／英文辨識引擎...")
    OCR_ENGINE = RapidOCR(
        params={
            "Det.engine_type": EngineType.ONNXRUNTIME,
            "Det.model_type": ModelType.MOBILE,
            "Det.ocr_version": OCRVersion.PPOCRV5,
            "Rec.engine_type": EngineType.ONNXRUNTIME,
            "Rec.lang_type": LangRec.CH,
            "Rec.model_type": ModelType.MOBILE,
            "Rec.ocr_version": OCRVersion.PPOCRV5,
        }
    )
    ENGINE_NAME = "rapidocr-ppocrv5"
else:
    print("正在初始化 RapidOCR（PaddleOCR PP-OCRv4）中英文辨識引擎...")
    OCR_ENGINE = RapidOCR()
    ENGINE_NAME = "rapidocr-ppocrv4"
print(f"引擎載入完成（{ENGINE_NAME}）。")


def prepare_image(image_bytes: bytes, scale: int = 2) -> np.ndarray:
    """讀取圖片、自動偵測深色背景並反相為白底黑字、適度放大與補邊，回傳 BGR 陣列。"""
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")

    # 偵測是否為深色背景（例如 YouTube / 系統深色模式），反相成白底黑字可大幅提升辨識準確率
    gray = np.array(img.convert("L"))
    is_dark_bg = float(np.median(gray)) < 110.0
    if is_dark_bg:
        img = ImageOps.invert(img)
        pad_color = (255, 255, 255)
    else:
        # 取圖片四邊中位數顏色作為補邊背景色，避免產生突兀邊界線
        arr = np.array(img)
        border_pixels = np.concatenate(
            [arr[0, :, :], arr[-1, :, :], arr[:, 0, :], arr[:, -1, :]], axis=0
        )
        pad_color = tuple(int(v) for v in np.median(border_pixels, axis=0))

    # 僅在圖片較小時適度放大，避免原本高解析度截圖過度放大反而失真
    if scale > 1 and max(img.width, img.height) < 1200:
        img = img.resize(
            (img.width * scale, img.height * scale),
            Image.Resampling.LANCZOS,
        )

    # 四周適度補白，避免貼近邊緣的文字與全形括號被切斷或漏檢
    pad = max(20, min(32, min(img.width, img.height) // 12))
    img = ImageOps.expand(img, border=pad, fill=pad_color)

    # 轉成 BGR（RapidOCR / OpenCV 預設色彩順序）
    return np.array(img)[:, :, ::-1].copy()


def run_ocr(img_bgr: np.ndarray) -> list:
    """執行 OCR 並統一轉為 [(bbox, text, conf), ...] 格式。"""
    if USE_RAPIDOCR_V3:
        res = OCR_ENGINE(img_bgr)
        if not res or not res.txts:
            return []
        return list(zip(res.boxes, res.txts, res.scores))

    results, _ = OCR_ENGINE(img_bgr)
    return results or []


def filter_noise_items(items: list) -> list:
    """過濾常見網頁截圖雜訊（低信心孤立符號、橫排頁面中的直向頭像／Logo 短字）。"""
    if not items:
        return []

    horizontal_count = sum(1 for item in items if item["w"] >= item["h"])
    is_mostly_horizontal = horizontal_count >= 2 and (horizontal_count / len(items)) >= 0.6

    filtered = []
    for item in items:
        text = item["text"]
        score = item["score"]
        w = item["w"]
        h = item["h"]

        # 規則 1：濾除信心度偏低的孤立單一 ASCII 字元或符號（常見於鈴鐺、箭頭等圖示誤判）
        if len(text) == 1 and text.isascii() and score < 0.75:
            continue

        # 規則 2：在橫排為主的頁面中，濾除高度明顯大於寬度的短 ASCII 直向字（常見於頭像或側邊小 Logo）
        if (
            is_mostly_horizontal
            and h > w * 1.4
            and text.isascii()
            and len(text) <= 6
        ):
            continue

        filtered.append(item)

    return filtered


def clean_lines_with_context(lines_text: list[str]) -> list[str]:
    """清理行內圖示符號雜訊，並利用同圖英文詞彙上下文修正 I / l 混淆。"""
    # 收集整張截圖中出現過的英文詞彙（長度 >= 2），作為 I / l 修正的上下文依據
    context_words = set()
    for line in lines_text:
        for word in re.findall(r"[A-Za-z]{2,}", line):
            context_words.add(word.lower())

    def fix_confused_i(match: re.Match) -> str:
        token = match.group(0)
        # 僅處理「大寫 I 開頭、其餘為小寫英數」的詞（例如 Ingliveofficial、Ing）
        if not re.match(r"^I[a-z][a-z0-9]*$", token):
            return token
        candidate = "l" + token[1:]
        # 若替換成 l 後完整吻合或前綴吻合圖中已出現的英文詞（例如 LNG -> lng），則修正為小寫 l
        if candidate in context_words or any(
            len(cw) >= 3 and candidate.startswith(cw) and not token.lower().startswith(cw)
            for cw in context_words
        ):
            return candidate
        return token

    cleaned = []
    for line in lines_text:
        # 規則 3：移除「冒號」與「/帳號」之間被誤認成單一符號／字母的小圖示（如 @、f）
        line = re.sub(
            r"([:：]\s*)[@#©®•·°oO0fFgG]\s*(/\s*[A-Za-z0-9._-]+)",
            r"\1\2",
            line,
        )
        # 規則 4：上下文 I / l 修正
        line = re.sub(r"\bI[a-z][a-z0-9]*\b", fix_confused_i, line)
        cleaned.append(line)

    return cleaned


def group_lines(results, min_conf: float = 0.35) -> str:
    """依文字框座標由上到下、由左到右排序，過濾雜訊並合併同一行文字。"""
    if not results:
        return ""

    items = []
    for bbox, text, conf in results:
        text = str(text).strip()
        try:
            score = float(conf)
        except (TypeError, ValueError):
            score = 1.0

        if not text or score < min_conf:
            continue

        if TO_TRADITIONAL is not None:
            text = TO_TRADITIONAL.convert(text)

        x_left = min(p[0] for p in bbox)
        x_right = max(p[0] for p in bbox)
        y_top = min(p[1] for p in bbox)
        y_bottom = max(p[1] for p in bbox)
        items.append({
            "x": x_left,
            "y": (y_top + y_bottom) / 2,
            "w": max(x_right - x_left, 1),
            "h": max(y_bottom - y_top, 1),
            "score": score,
            "text": text,
        })

    items = filter_noise_items(items)
    if not items:
        return ""

    items.sort(key=lambda item: item["y"])
    lines = []
    current = [items[0]]

    for item in items[1:]:
        ref = current[0]
        if abs(item["y"] - ref["y"]) <= max(ref["h"], item["h"]) * 0.6:
            current.append(item)
        else:
            lines.append(current)
            current = [item]
    lines.append(current)

    output = []
    for line in lines:
        line.sort(key=lambda item: item["x"])
        output.append(" ".join(item["text"] for item in line))

    output = clean_lines_with_context(output)
    return "\n".join(output)


class OCRHandler(BaseHTTPRequestHandler):
    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _send_html(self, status: int, content: bytes, head_only: bool = False):
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        if not head_only:
            self.wfile.write(content)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.end_headers()

    def do_HEAD(self):
        path = urlsplit(self.path).path
        if path in ("/", "/index.html") and INDEX_HTML_PATH.exists():
            self._send_html(200, INDEX_HTML_PATH.read_bytes(), head_only=True)
        elif path == "/health":
            body = json.dumps({"status": "ok", "engine": ENGINE_NAME}, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Private-Network", "true")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
        else:
            self.send_response(404)
            self.end_headers()

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/health":
            self._send_json(200, {"status": "ok", "engine": ENGINE_NAME})
        elif path in ("/", "/index.html") and INDEX_HTML_PATH.exists():
            self._send_html(200, INDEX_HTML_PATH.read_bytes())
        else:
            self._send_json(404, {"ok": False, "error": "Not found"})

    def do_POST(self):
        path = urlsplit(self.path).path
        if path != "/ocr":
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            data = json.loads(raw.decode("utf-8"))
            image_b64 = data.get("image", "")
            scale = int(data.get("scale", 2))

            if "," in image_b64:
                image_b64 = image_b64.split(",", 1)[1]
            image_bytes = base64.b64decode(image_b64)

            img_bgr = prepare_image(image_bytes, scale=scale)
            results = run_ocr(img_bgr)
            text = group_lines(results)
            self._send_json(200, {"ok": True, "text": text})
        except Exception as exc:
            self._send_json(500, {"ok": False, "error": str(exc)})


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), OCRHandler)
    print(f"本地 OCR 伺服器已啟動：http://{HOST}:{PORT}")
    print("按 Ctrl+C 可停止伺服器。")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n伺服器已關閉。")
