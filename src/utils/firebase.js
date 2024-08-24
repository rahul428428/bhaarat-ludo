 
import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
    apiKey: "AIzaSyDv0VkzF5bQzCngJr-aFTjswHWnKjHPKj8",
    authDomain: "bhaaratludo.firebaseapp.com",
    projectId: "bhaaratludo",
    storageBucket: "bhaaratludo.appspot.com",
    messagingSenderId: "47288026040",
    appId: "1:47288026040:web:52dd25a378137d0d82c54d",
    measurementId: "G-5NSLZM5R35"
};
let messaging;

if (typeof window !== 'undefined' && typeof navigator !== 'undefined') {
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  // Initialize Firebase Messaging
  messaging = getMessaging(app);
}

export { messaging };