# CITX – Login con Google

## Estructura de archivos

```
citx/
├── index.html              ← Pantalla de inicio de sesión
├── dashboard.html          ← Pantalla del usuario autenticado
├── css/
│   └── style.css
├── js/
│   ├── firebase-config.js  ← ⚠️ AQUÍ van tus claves de Firebase
│   ├── auth.js             ← Lógica del login
│   └── dashboard.js        ← Lógica del dashboard
└── assets/
    ├── logo.svg
    ├── google-icon.svg
    ├── facebook-icon.svg
    └── apple-icon.svg
```

---

## ⚙️ Configuración paso a paso

### 1. Crear proyecto en Firebase

1. Entra a [https://console.firebase.google.com](https://console.firebase.google.com)
2. Haz clic en **"Agregar proyecto"** → ponle un nombre (ej. `citx-colegio`)
3. Sigue los pasos (puedes desactivar Analytics si no lo necesitas)

### 2. Registrar tu app web

1. En el panel del proyecto, haz clic en el ícono **`</>`** (Web)
2. Ponle un apodo (ej. `citx-web`) y haz clic en **"Registrar app"**
3. Firebase te mostrará un bloque `firebaseConfig` — **copia esos valores**

### 3. Pegar las claves en el proyecto

Abre `js/firebase-config.js` y reemplaza cada valor:

```js
const firebaseConfig = {
  apiKey:            "AIzaSy...",        // ← tu valor real
  authDomain:        "citx-colegio.firebaseapp.com",
  projectId:         "citx-colegio",
  storageBucket:     "citx-colegio.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123456789:web:abc123"
};
```

### 4. Activar inicio de sesión con Google

1. En la consola de Firebase, ve a **Authentication** (menú izquierdo)
2. Haz clic en **"Comenzar"**
3. En la pestaña **"Método de acceso"**, activa **Google**
4. Pon el correo de soporte del proyecto (cualquier Gmail tuyo)
5. Guarda

### 5. Crear la base de datos (Firestore)

1. En el menú izquierdo: **Firestore Database** → **"Crear base de datos"**
2. Elige **"Comenzar en modo de prueba"** (válido 30 días; luego ajusta las reglas)
3. Selecciona la región más cercana (ej. `us-central1`) y listo

### 6. Autorizar tu dominio

Si subes la web a un hosting (Firebase Hosting, Netlify, etc.):

1. Ve a **Authentication → Configuración → Dominios autorizados**
2. Agrega tu dominio (ej. `micolegio.com`)

> En `localhost` funciona sin configuración adicional.

---

## 🚀 Subir a Firebase Hosting (opcional)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # apunta a la carpeta citx/
firebase deploy
```

---

## 🔐 ¿Qué datos se guardan en Firestore?

Cada vez que un usuario inicia sesión, se crea/actualiza un documento en la colección `usuarios`:

```json
{
  "nombre":       "María González",
  "email":        "maria@gmail.com",
  "foto":         "https://...",
  "proveedor":    "google",
  "ultimoAcceso": "2024-05-27T..."
}
```

El documento se identifica con el **UID único de Firebase**, no con el email.

---

## ❓ Solución de problemas comunes

| Error | Causa | Solución |
|-------|-------|----------|
| `auth/unauthorized-domain` | Dominio no autorizado | Agrega el dominio en Auth → Configuración |
| `auth/popup-blocked` | El navegador bloqueó el popup | Permite popups para tu sitio |
| `firebaseConfig` con valores `"TU_..."` | No pegaste tus claves | Edita `js/firebase-config.js` |
# ExpotecnicaCITXgoogle
