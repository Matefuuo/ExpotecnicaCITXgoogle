// js/auth.js  –  Lógica de la pantalla de login

const loadingScreen = document.getElementById('loading-screen');
const loginCard     = document.getElementById('login-card');
const btnGoogle     = document.getElementById('btn-google');

// ── Utilidad: toast ──────────────────────────────────────────
function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = 'toast' + (isError ? ' error' : '');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ── Si ya hay sesión, redirige directamente ──────────────────
auth.onAuthStateChanged(user => {
  loadingScreen.classList.add('hidden');
  if (user) {
    window.location.replace('dashboard.html');
  }
});

// ── Login con Google ─────────────────────────────────────────
btnGoogle.addEventListener('click', async () => {
  const provider = new firebase.auth.GoogleAuthProvider();

  // Fuerza selección de cuenta cada vez (mejor UX en colegios con cuentas compartidas)
  provider.setCustomParameters({ prompt: 'select_account' });

  btnGoogle.disabled   = true;
  btnGoogle.textContent = 'Conectando…';

  try {
    const result = await auth.signInWithPopup(provider);
    const user   = result.user;

    // ── Guarda / actualiza datos en Firestore ────────────────
    await db.collection('usuarios').doc(user.uid).set({
      nombre:      user.displayName,
      email:       user.email,
      foto:        user.photoURL,
      proveedor:   'google',
      ultimoAcceso: firebase.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });  // merge:true no sobreescribe campos extra que ya existan

    // Redirige al dashboard
    window.location.replace('dashboard.html');

  } catch (err) {
    console.error(err);

    const mensajes = {
      'auth/popup-closed-by-user':   'Cerraste la ventana antes de iniciar sesión.',
      'auth/cancelled-popup-request':'Solo puede haber una ventana de inicio a la vez.',
      'auth/network-request-failed': 'Error de red. Revisa tu conexión.',
    };

    showToast(mensajes[err.code] || 'Ocurrió un error. Intenta de nuevo.', true);

    btnGoogle.disabled   = false;
    btnGoogle.innerHTML  = `<img src="assets/google-icon.svg" alt="Google" class="btn-icon"> Iniciar con Google`;
  }
});
