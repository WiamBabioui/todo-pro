// pages/LoginPage.jsx
// Page de connexion — formulaire contrôlé

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/usersService";
import Spinner from "../components/Spinner";

export default function LoginPage() {
  const navigate = useNavigate();

  // ── State du formulaire contrôlé ──────────────────────────
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  // Mise à jour générique de n'importe quel champ
  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ── Soumission du formulaire ──────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();  // empêche le rechargement de la page
    setError("");
    setLoading(true);
    try {
      const user = await loginUser(formData);
      // Stocker l'utilisateur connecté dans sessionStorage
      sessionStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/tasks");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <div className="auth-logo">TODO<span>.PRO</span></div>
          <p className="auth-subtitle">Gestion de tâches quotidiennes</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="form-body">
              <h2 style={{ fontSize: 18 }}>Connexion</h2>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">Mot de passe</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && <p className="form-error">⚠ {error}</p>}

              <button
                className="btn btn-primary"
                type="submit"
                disabled={loading}
                style={{ width: "100%", justifyContent: "center" }}
              >
                {loading ? <Spinner /> : "Se connecter →"}
              </button>

              <p style={{ fontSize: 11, color: "var(--text-dim)", textAlign: "center" }}>
                Démo → demo@todo.pro / demo123
              </p>
            </div>
          </form>

          <div className="auth-footer">
            Pas encore de compte ?{" "}
            <button type="button" onClick={() => navigate("/register")}>
              S'inscrire
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
