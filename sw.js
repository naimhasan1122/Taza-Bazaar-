importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey:"AIzaSyCbaHWzP342aM454Qw2U3lAv7aw3K0FMPg",
  authDomain:"taza-bazar-62c60.firebaseapp.com",
  projectId:"taza-bazar-62c60",
  storageBucket:"taza-bazar-62c60.firebasestorage.app",
  messagingSenderId:"959164783804",
  appId:"1:959164783804:web:c36e1c34be5257f1b404b9"
});
firebase.messaging();
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var link=(e.notification.data&&e.notification.data.FCM_MSG&&e.notification.data.FCM_MSG.notification&&e.notification.data.FCM_MSG.notification.click_action)||'./';
  e.waitUntil(self.clients.matchAll({type:'window'}).then(function(l){
    if(l.length)return l[0].focus();
    return self.clients.openWindow(link);
  }));
});
