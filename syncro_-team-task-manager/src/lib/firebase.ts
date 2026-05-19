import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, CACHE_SIZE_UNLIMITED } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

// Initialize Firestore with specific settings to avoid common issues in sandboxed environments
export const db = initializeFirestore(app, {
  // We don't explicitly disable persistence here because Firestore for Web doesn't use it by default
  // unless you call enableIndexedDbPersistence.
  // However, setting some defaults can help.
});

export const auth = getAuth(app);
