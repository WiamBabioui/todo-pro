// ============================================================
//  services/usersService.js
//  ❌ Pas de JSX
//  ❌ Pas de useState / useEffect
//  ✅ Fonctions utilitaires asynchrones uniquement
//
//  Simule une base d'utilisateurs en mémoire.
//  Dans un vrai projet : remplacer par des appels API réels.
// ============================================================

let _users = [
  {
    id: 1,
    name: "Demo User",
    email: "demo@todo.pro",
    password: "demo123",
  },
];

let _nextUserId = 2;

// ── Récupère tous les utilisateurs ────────────────────────
export async function getUsers() {
  await delay(100);
  return [..._users];
}

// ── Inscrit un nouvel utilisateur ─────────────────────────
export async function registerUser({ name, email, password }) {
  await delay(250);

  const exists = _users.find((u) => u.email === email);
  if (exists) {
    throw new Error("Un compte avec cet email existe déjà.");
  }

  const newUser = { id: _nextUserId++, name, email, password };
  _users = [..._users, newUser];
  return newUser;
}

// ── Connecte un utilisateur existant ──────────────────────
export async function loginUser({ email, password }) {
  await delay(250);

  const user = _users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error("Email ou mot de passe incorrect.");
  }

  return user;
}

// ── Helper interne ─────────────────────────────────────────
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
