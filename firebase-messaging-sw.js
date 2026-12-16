// Импортируем Firebase SDK для Service Worker (compat-версия)
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

// Конфигурация вашего проекта
const firebaseConfig = {
 apiKey: "AIzaSyDY_wYz0hyuokr99iqmANseqBMq8KbzhKw",
  authDomain: "flutter-dbadb.firebaseapp.com",
  projectId: "flutter-dbadb",
  storageBucket: "flutter-dbadb.firebasestorage.app",
  messagingSenderId: "420611874275",
  appId: "1:420611874275:web:8b2782108cf0b9e556d4d6",
  measurementId: "G-9Y5RPMQT59"
};

// Инициализируем Firebase внутри воркера
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Слушатель для обработки уведомлений, когда вкладка закрыта/в фоне
messaging.onBackgroundMessage((payload) => {
  console.log('[sw.js] Получено фоновое сообщение:', payload);

  const notificationTitle = payload.notification?.title || 'Новое уведомление';
  const notificationOptions = {
    body: payload.notification?.body || 'У вас новое сообщение!',
    icon: payload.notification?.icon || '/favicon.ico' // Путь к вашей иконке
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
