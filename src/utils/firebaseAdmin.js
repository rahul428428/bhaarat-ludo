// firebaseAdmin.js
import admin from 'firebase-admin';
import { readFileSync } from 'fs';

// Path to your service account key
const serviceAccount = JSON.parse(readFileSync('service_account.json'));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}
export const adminmessaging = admin.messaging();
