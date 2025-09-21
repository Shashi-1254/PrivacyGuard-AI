import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    storageBucket: 'studio-6467922236-58dfc.appspot.com'
  });
}

export default admin;