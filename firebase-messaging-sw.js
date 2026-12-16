importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.1.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDY_wYz0hyuokr99iqmANseqBMq8KbzhKw",
  authDomain: "flutter-dbadb.firebaseapp.com",
  projectId: "flutter-dbadb",
  storageBucket: "flutter-dbadb.firebasestorage.app",
  messagingSenderId: "420611874275",
  appId: "1:420611874275:web:8b2782108cf0b9e556d4d6",
  measurementId: "G-9Y5RPMQT59"
});

const messaging = firebase.messaging();
console.log(123);
