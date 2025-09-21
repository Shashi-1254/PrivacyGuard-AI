import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAbPIUp29dA2GD9tRpGCJLVO8D1itxcVWU",
  authDomain: "studio-6467922236-58dfc.firebaseapp.com",
  projectId: "studio-6467922236-58dfc",
  storageBucket: "studio-6467922236-58dfc.appspot.com",
  messagingSenderId: "303255102866",
  appId: "1:303255102866:web:9dbabf037be588dd420d4b"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const storage = getStorage(app);
const db = getFirestore(app);

export { app, auth, storage, db };
