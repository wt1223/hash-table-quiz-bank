import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  onSnapshot,
  writeBatch
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const ADMIN_PASSWORD_EMAIL = "admin@quiz.local";

const firebaseConfig = {
  apiKey: "AIzaSyC5ZXxMy_-jI5Mg_pNI9OySwEZuD0O3_4Y",
  authDomain: "study-quiz-bank.firebaseapp.com",
  projectId: "study-quiz-bank",
  storageBucket: "study-quiz-bank.firebasestorage.app",
  messagingSenderId: "166323454454",
  appId: "1:166323454454:web:aa0f8b5b8fb689f5e287d7",
  measurementId: "G-EPGKRLJW1F"
};

const cloudAuthBtn = document.getElementById("cloudAuthBtn");
const pushCloudBtn = document.getElementById("pushCloudBtn");
const cloudAuthDialog = document.getElementById("cloudAuthDialog");
const closeCloudAuthBtn = document.getElementById("closeCloudAuthBtn");
const cloudPasswordForm = document.getElementById("cloudPasswordForm");
const cloudPasswordInput = document.getElementById("cloudPasswordInput");
const cloudPasswordSubmitBtn = document.getElementById("cloudPasswordSubmitBtn");
const cloudGoogleLoginBtn = document.getElementById("cloudGoogleLoginBtn");
const bridge = window.__QUIZ_CLOUD_BRIDGE__;

let app = null;
let auth = null;
let db = null;
let currentUser = null;
let cloudEmpty = false;
let cloudError = false;
let cloudSnapshotReceived = false;
let cloudWasNonEmpty = false;
let initUploadTriggered = false;
let isSyncingToCloud = false;
let queuedSyncRequest = null;
let activeSyncOps = 0;
let cloudDocIds = new Set();
let cloudQuestionCount = 0;
let cloudChapterCount = 0;
let lastCloudSyncAt = null;

function emitCloudStatus() {
  bridge?.onCloudStatusChange?.({
    connected: Boolean(db) && !cloudError,
    error: cloudError,
    loggedIn: Boolean(currentUser),
    userEmail: currentUser?.email || "",
    cloudEmpty,
    cloudQuestionCount,
    cloudChapterCount,
    lastSyncedAt: lastCloudSyncAt
  });
}

function stripQuestionId(q) {
  const { id, ...rest } = q || {};
  return rest;
}

function makeChapterDocId(course, chapter) {
  const builtinId = bridge?.getBuiltinChapterId?.(course, chapter);
  if (builtinId) return builtinId;
  const key = `${course || ""}::${chapter || ""}`;
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `custom_${(hash >>> 0).toString(36)}_${key.length}`;
}

function updateCloudButtonUI() {
  if (!cloudAuthBtn) return;
  if (cloudError) {
    cloudAuthBtn.textContent = "☁️ 僅本機模式";
    cloudAuthBtn.title = "雲端未連線，目前使用瀏覽器本機題庫";
    return;
  }
  if (currentUser) {
    if (currentUser.email === ADMIN_PASSWORD_EMAIL) {
      cloudAuthBtn.textContent = "🔑 已驗證管理權限・登出";
      cloudAuthBtn.title = "目前已透過管理密碼啟用雲端即時同步（點擊登出）";
    } else {
      const prefix = (currentUser.email || "管理員").split("@")[0];
      cloudAuthBtn.textContent = `☁️ 已登入（${prefix}）・登出`;
      cloudAuthBtn.title = `目前登入：${currentUser.email || ""}（點擊登出）`;
    }
  } else {
    cloudAuthBtn.textContent = "☁️ 雲端同步・管理登入";
    cloudAuthBtn.title = "輸入管理密碼或登入 Google 帳號以啟用雲端即時寫入同步";
  }
}

async function executeSyncToCloud(list, { manual = false, isInit = false } = {}) {
  activeSyncOps++;
  try {
    const groups = new Map();
    for (const item of list) {
      const course = String(item.course || "").trim() || "演算法";
      const chapter = String(item.chapter || "").trim() || "第 9 章：雜湊表";
      const docId = makeChapterDocId(course, chapter);
      if (!groups.has(docId)) {
        groups.set(docId, {
          id: docId,
          course,
          chapter,
          order: groups.size,
          questions: []
        });
      }
      groups.get(docId).questions.push(stripQuestionId({ ...item, course, chapter }));
    }

    const batch = writeBatch(db);
    const nextDocIds = new Set();
    const now = Date.now();
    const updatedBy = currentUser.email || "";

    for (const [docId, payload] of groups.entries()) {
      nextDocIds.add(docId);
      batch.set(doc(db, "quiz_chapters", docId), {
        ...payload,
        updatedAt: now,
        updatedBy
      });
    }

    // 僅在已收到首次雲端快照後才比對移除舊章節，避免啟動前因 cloudDocIds 為空漏刪或誤判
    if (cloudSnapshotReceived) {
      for (const oldId of cloudDocIds) {
        if (!nextDocIds.has(oldId)) {
          batch.delete(doc(db, "quiz_chapters", oldId));
        }
      }
    }

    await batch.commit();
    cloudDocIds = nextDocIds;
    cloudEmpty = nextDocIds.size === 0;
    if (!cloudEmpty) cloudWasNonEmpty = true;
    cloudQuestionCount = list.length;
    cloudChapterCount = groups.size;
    lastCloudSyncAt = now;
    emitCloudStatus();

    if (isInit) {
      bridge?.showToast?.("☁️ 已自動將現有題庫初始化上傳至雲端");
    } else {
      bridge?.showToast?.("☁️ 已即時同步至雲端");
    }
  } catch (err) {
    if (isInit) initUploadTriggered = false;
    console.error("Firestore sync error:", err);
    if (err?.code === "permission-denied") {
      bridge?.showToast?.("無寫入權限：請確認 Firestore 規則與目前驗證帳號一致");
    } else {
      bridge?.showToast?.(`雲端同步失敗：${err?.message || "請稍後重試"}`);
    }
  } finally {
    activeSyncOps = Math.max(0, activeSyncOps - 1);
  }
}

async function syncToCloud(list, { manual = false, isInit = false } = {}) {
  if (!db || cloudError) {
    if (manual) bridge?.showToast?.("雲端服務未連線，目前僅儲存於本機");
    return;
  }
  if (!currentUser) {
    if (manual) bridge?.showToast?.("請先點右上角「雲端同步・管理登入」完成驗證後再同步至雲端");
    return;
  }
  if (!Array.isArray(list)) return;

  // 串行寫入佇列：若前一筆同步尚未完成，只保留最新狀態待其完成後接續寫入，避免亂序覆寫
  if (isSyncingToCloud) {
    queuedSyncRequest = {
      list: list.map((q) => ({ ...q })),
      manual: manual || Boolean(queuedSyncRequest?.manual),
      isInit: isInit && Boolean(queuedSyncRequest?.isInit)
    };
    return;
  }

  isSyncingToCloud = true;
  try {
    await executeSyncToCloud(list, { manual, isInit });
    while (queuedSyncRequest) {
      const next = queuedSyncRequest;
      queuedSyncRequest = null;
      await executeSyncToCloud(next.list, { manual: next.manual, isInit: next.isInit });
    }
  } finally {
    isSyncingToCloud = false;
  }
}

window.__syncQuizToCloud = syncToCloud;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);

  onAuthStateChanged(auth, (user) => {
    currentUser = user || null;
    document.body.classList.toggle("is-admin-logged-in", Boolean(currentUser));
    updateCloudButtonUI();
    emitCloudStatus();
    if (currentUser && cloudSnapshotReceived && cloudEmpty && !cloudWasNonEmpty && !initUploadTriggered) {
      const localList = bridge?.getQuestions?.() || [];
      if (localList.length > 0) {
        initUploadTriggered = true;
        syncToCloud(localList, { manual: false, isInit: true });
      }
    }
  });

  onSnapshot(
    collection(db, "quiz_chapters"),
    (snapshot) => {
      cloudError = false;
      cloudSnapshotReceived = true;
      if (snapshot.empty) {
        cloudEmpty = true;
        cloudDocIds = new Set();
        cloudQuestionCount = 0;
        cloudChapterCount = 0;
        updateCloudButtonUI();
        emitCloudStatus();
        if (currentUser && !cloudWasNonEmpty && !initUploadTriggered) {
          const localList = bridge?.getQuestions?.() || [];
          if (localList.length > 0) {
            initUploadTriggered = true;
            syncToCloud(localList, { manual: false, isInit: true });
          }
        }
        return;
      }

      cloudEmpty = false;
      cloudWasNonEmpty = true;
      cloudDocIds = new Set(snapshot.docs.map((d) => d.id));
      updateCloudButtonUI();

      const docsData = snapshot.docs
        .map((d) => ({ docId: d.id, ...d.data() }))
        .sort((a, b) => {
          const oa = Number.isFinite(a.order) ? a.order : 9999;
          const ob = Number.isFinite(b.order) ? b.order : 9999;
          if (oa !== ob) return oa - ob;
          return String(a.id || a.docId).localeCompare(String(b.id || b.docId));
        });

      const cloudList = docsData.flatMap((d) => (Array.isArray(d.questions) ? d.questions : []));
      cloudQuestionCount = cloudList.length;
      cloudChapterCount = snapshot.size;
      const maxUpdatedAt = docsData.reduce((mx, d) => {
        const ts = Number(d.updatedAt);
        return Number.isFinite(ts) && ts > mx ? ts : mx;
      }, 0);
      if (maxUpdatedAt > 0) lastCloudSyncAt = maxUpdatedAt;
      emitCloudStatus();
      if (cloudList.length === 0) return;
      // 忽略本機尚未提交完成的暫態快照或寫入進行中的回彈，避免剛做的編輯被舊快照蓋回
      if (snapshot.metadata?.hasPendingWrites || activeSyncOps > 0 || isSyncingToCloud) return;

      bridge?.applyCloudQuestions?.(cloudList);
    },
    (err) => {
      console.warn("Firestore snapshot unavailable:", err);
      cloudError = true;
      updateCloudButtonUI();
      emitCloudStatus();
    }
  );
} catch (err) {
  console.warn("Firebase init failed:", err);
  cloudError = true;
  updateCloudButtonUI();
  emitCloudStatus();
}

cloudAuthBtn?.addEventListener("click", async () => {
  if (location.protocol === "file:") {
    bridge?.showToast?.("請透過 GitHub Pages 網址開啟以使用雲端同步驗證");
    return;
  }
  if (!auth) {
    bridge?.showToast?.("雲端服務尚未連線，目前為僅本機模式");
    return;
  }
  if (currentUser) {
    try {
      await signOut(auth);
      bridge?.showToast?.("已登出雲端管理權限");
    } catch (err) {
      bridge?.showToast?.(`登出失敗：${err?.message || "請稍後重試"}`);
    }
    return;
  }
  if (cloudPasswordInput) cloudPasswordInput.value = "";
  cloudAuthDialog?.showModal();
  cloudPasswordInput?.focus();
});

closeCloudAuthBtn?.addEventListener("click", () => {
  cloudAuthDialog?.close();
});

cloudPasswordForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth) {
    bridge?.showToast?.("雲端服務尚未連線，目前為僅本機模式");
    return;
  }
  const password = cloudPasswordInput?.value || "";
  if (!password) return;

  if (cloudPasswordSubmitBtn) cloudPasswordSubmitBtn.disabled = true;
  try {
    await signInWithEmailAndPassword(auth, ADMIN_PASSWORD_EMAIL, password);
    if (cloudPasswordInput) cloudPasswordInput.value = "";
    cloudAuthDialog?.close();
    bridge?.showToast?.("🔑 密碼驗證成功，已啟用雲端即時同步");
  } catch (err) {
    const code = err?.code || "";
    if (
      code === "auth/invalid-credential" ||
      code === "auth/wrong-password" ||
      code === "auth/user-not-found"
    ) {
      bridge?.showToast?.("管理密碼錯誤，請再試一次");
      cloudPasswordInput?.select();
    } else if (code === "auth/too-many-requests") {
      bridge?.showToast?.("嘗試次數過多，請稍後再試");
    } else {
      bridge?.showToast?.(`驗證失敗：${err?.message || "請稍後重試"}`);
    }
  } finally {
    if (cloudPasswordSubmitBtn) cloudPasswordSubmitBtn.disabled = false;
  }
});

cloudGoogleLoginBtn?.addEventListener("click", async () => {
  if (!auth) {
    bridge?.showToast?.("雲端服務尚未連線，目前為僅本機模式");
    return;
  }
  if (cloudGoogleLoginBtn.disabled) return;
  cloudGoogleLoginBtn.disabled = true;
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
    cloudAuthDialog?.close();
    bridge?.showToast?.("登入成功，已啟用雲端即時同步");
  } catch (err) {
    const code = err?.code || "";
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      bridge?.showToast?.("已取消登入");
    } else if (code === "auth/unauthorized-domain") {
      bridge?.showToast?.("網域尚未授權，請於 Firebase Authentication 新增此網域");
    } else {
      bridge?.showToast?.(`登入失敗：${err?.message || "請稍後重試"}`);
    }
  } finally {
    cloudGoogleLoginBtn.disabled = false;
  }
});

pushCloudBtn?.addEventListener("click", () => {
  syncToCloud(bridge?.getQuestions?.() || [], { manual: true });
});
