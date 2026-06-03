// ─────────────────────────────────────────────────────────────
//  js/firebase-config.js
//
//  INSTRUCCIONES:
//  1. Ve a https://console.firebase.google.com
//  2. Crea un proyecto (o usa uno existente)
//  3. En "Configuración del proyecto" → "Tus apps" → agrega una app web
//  4. Copia los valores de firebaseConfig y pégalos aquí abajo
//  5. En Firebase Console activa:
//       Authentication → Métodos de inicio → Google
//       Firestore Database → crear base de datos (modo producción o prueba)
// ─────────────────────────────────────────────────────────────

const firebaseConfig = {
  apiKey: "AIzaSyATV7ysBJDwhV3pgvJ0oqsiI0ZnsWus4b8",
  authDomain: "citx1-87298.firebaseapp.com",
  projectId: "citx1-87298",
  storageBucket: "citx1-87298.firebasestorage.app",
  messagingSenderId: "99400846461",
  appId: "1:99400846461:web:2f8dd1465804f3fe03b514"
};

// Inicializa Firebase (disponible globalmente)
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db   = firebase.firestore();
