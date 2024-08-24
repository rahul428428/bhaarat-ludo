importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js");
importScripts(
  "https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyDv0VkzF5bQzCngJr-aFTjswHWnKjHPKj8",
  authDomain: "bhaaratludo.firebaseapp.com",
  projectId: "bhaaratludo",
  storageBucket: "bhaaratludo.appspot.com",
  messagingSenderId: "47288026040",
  appId: "1:47288026040:web:52dd25a378137d0d82c54d",
  measurementId: "G-5NSLZM5R35" 
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Received background message ', payload);
  // const notificationTitle = payload.notification.title;
  // const notificationOptions = {
  //   body: payload.notification.body,
  //   icon: payload.notification.icon,
  // };

  // self.registration.showNotification(notificationTitle, notificationOptions);
  // self.
});
