// js/dashboard.js  –  Lógica del dashboard post-login

const loadingScreen = document.getElementById('loading-screen');
const dashboardCard = document.getElementById('dashboard-card');
const btnLogout     = document.getElementById('btn-logout');

function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = 'toast' + (isError ? ' error' : '');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ── Verifica sesión activa ───────────────────────────────────
auth.onAuthStateChanged(user => {
  loadingScreen.classList.add('hidden');

  if (!user) {
    // Sin sesión → vuelve al login
    window.location.replace('index.html');
    return;
  }

  // Muestra datos del usuario
  document.getElementById('user-name').textContent  = user.displayName  || 'Sin nombre';
  document.getElementById('user-email').textContent = user.email        || '';
  const photoEl = document.getElementById('user-photo');
  if (user.photoURL) {
    photoEl.src = user.photoURL;
  } else {
    // Avatar genérico con iniciales
    photoEl.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'U')}&background=5b2be0&color=fff&size=88`;
  }

  dashboardCard.style.display = 'block';
});

// ── Cerrar sesión ────────────────────────────────────────────
btnLogout.addEventListener('click', async () => {
  try {
    await auth.signOut();
    window.location.replace('index.html');
  } catch {
    showToast('No se pudo cerrar la sesión. Intenta de nuevo.', true);
  }
});
