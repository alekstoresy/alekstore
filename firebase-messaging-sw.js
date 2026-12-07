importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCSLJ1hLHareLcm2f47k7R9e94S2__tiSo",
  authDomain: "alek-store-sy.firebaseapp.com",
  projectId: "alek-store-sy",
  storageBucket: "alek-store-sy.firebasestorage.app",
  messagingSenderId: "548433474828",
  appId: "1:548433474828:web:aa9b373aeb483b5efb4529"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || "Alek Store ✨";
  const options = {
    body: (payload.notification && payload.notification.body) || "وصلت تشكيلة جديدة في متجرنا!",
    icon: "https://alekstoresy.github.io/alekstore/logo.webp",
    badge: "https://alekstoresy.github.io/alekstore/logo.webp",
    data: { url: (payload.data && payload.data.url) || "https://alekstoresy.github.io/alekstore/" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "https://alekstoresy.github.io/alekstore/";
  event.waitUntil(clients.openWindow(targetUrl));
});
