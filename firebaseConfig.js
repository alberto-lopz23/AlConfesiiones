// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsH9w3rNnFFlrKQYgnh7tcId584mrMSqk",
  authDomain: "alconfesiones-2e1b5.firebaseapp.com",
  projectId: "alconfesiones-2e1b5",
  storageBucket: "alconfesiones-2e1b5.firebasestorage.app",
  messagingSenderId: "827249529789",
  appId: "1:827249529789:web:c433cc5d860006a49fb8d4",
  measurementId: "G-64PNFHRHBP",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const analytics = firebase.analytics();
