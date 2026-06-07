import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace the following with your app's Firebase project configuration
// You can find these in your Firebase Console -> Project Settings
const firebaseConfig = {
    apiKey: "AIzaSyD59POHZSXeru4m1bD2pBHgLa3o_-H54EE",
    authDomain: "wedding-uli-maye.firebaseapp.com",
    databaseURL: "https://wedding-uli-maye-default-rtdb.firebaseio.com",
    projectId: "wedding-uli-maye",
    storageBucket: "wedding-uli-maye.firebasestorage.app",
    messagingSenderId: "267754990042",
    appId: "1:267754990042:web:2508865107c0ed6e7138e3",
    measurementId: "G-853ZCFPMY8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
