FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HOST=0.0.0.0 \
    PORT=7860

# 安裝 OpenCV / RapidOCR 執行所需系統相依套件
RUN apt-get update && apt-get install -y --no-install-recommends \
    libglib2.0-0 \
    libgl1 \
    && rm -rf /var/lib/apt/lists/*

# 建立非 root 使用者（相容 Hugging Face Spaces UID 1000 規範）
RUN useradd -m -u 1000 user
WORKDIR /app

COPY local-server/requirements.txt ./local-server/requirements.txt
RUN pip install --no-cache-dir -r local-server/requirements.txt

COPY index.html ./index.html
COPY local-server/server.py ./local-server/server.py

RUN chown -R user:user /app
USER user

# 預先初始化 RapidOCR PP-OCRv5 以快取模型檔案，加快雲端冷啟動速度
RUN python -c "import sys; sys.path.insert(0, '/app/local-server'); import server; print('Preloaded:', server.ENGINE_NAME)"

EXPOSE 7860

CMD ["python", "local-server/server.py"]
