// notificationService.js
import { adminmessaging } from "./firebaseAdmin";

export async function sendNotification(fcmToken, message,messageTitle,messageIcon) {
  if (!fcmToken || !message) {
    throw new Error('FCM token and message are required');
  }

  try {
    const response = await adminmessaging.send({
      token: fcmToken,
      notification: {
        title: messageTitle,
        body: message
      },
      webpush: {
        notification: {
          icon: messageIcon  
        }
      },
    });

    console.log('Notification sent successfully:', response);
    return response;
  } catch (error) {
    console.error('Error sending notification:', error);
    throw error;
  }
}
