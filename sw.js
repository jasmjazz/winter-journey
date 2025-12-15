const CACHE_NAME = "v1";

// 安裝時 (Install)
self.addEventListener("install", (event) => {
  console.log("Service Worker 已安裝");
  self.skipWaiting();
});

// 啟動時 (Activate)
self.addEventListener("activate", (event) => {
  console.log("Service Worker 已啟動");
});

// 攔截請求 (Fetch) - 這裡是最簡單的透傳，不做複雜快取
self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});

