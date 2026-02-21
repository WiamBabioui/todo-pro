// components/Navbar.jsx
// Barre de navigation principale (sticky)

export default function Navbar({ user, onLogout }) {
  // Première lettre du nom pour l'avatar
  const initial = user?.name?.[0]?.toUpperCase() || "U";

  return (
    <nav className="navbar">
      <div className="nav-logo">
        TODO<span>.PRO</span>
      </div>

      <div className="nav-user">
        <span>{user?.email}</span>
        <div className="nav-avatar" title={user?.name}>
          {initial}
        </div>
        <button
          className="btn btn-ghost btn-icon"
          onClick={onLogout}
          title="Déconnexion"
        >
          ⏻
        </button>
      </div>
    </nav>
  );
}
