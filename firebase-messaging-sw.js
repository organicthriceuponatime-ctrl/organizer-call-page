/* Firebase background push receiver. This file is public and contains only
   the public Firebase web configuration from firebase-config.js. */
importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-messaging-compat.js');
importScripts('./firebase-config.js');

if (!self.ORGANIZER_FIREBASE_CONFIG || !self.ORGANIZER_FIREBASE_CONFIG.projectId ||
    String(self.ORGANIZER_FIREBASE_CONFIG.apiKey || '').indexOf('REPLACE_') === 0) {
  throw new Error('Organizer Firebase public configuration has not been completed.');
}
firebase.initializeApp(self.ORGANIZER_FIREBASE_CONFIG);
firebase.messaging();
// FCM automatically displays notification payloads received while this page
// is in the background or closed. webpush.fcm_options.link opens Organizer.
