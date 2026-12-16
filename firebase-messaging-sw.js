// Импортируем Firebase SDK для Service Worker (compat-версия)
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

// Конфигурация вашего проекта
const firebaseConfig = {
  apiKey: "AIzaSyBxPdG50W4MM50znuNXeN2GZmKchn6cRn4",
  authDomain: "college-6310c.firebaseapp.com",
  databaseURL: "https://college-6310c-default-rtdb.firebaseio.com",
  projectId: "college-6310c",
  storageBucket: "college-6310c.firebasestorage.app",
  messagingSenderId: "25474168630",
  appId: "1:25474168630:web:968c7e83aeee3bb389a597",
  measurementId: "G-Z50WP322MK"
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
