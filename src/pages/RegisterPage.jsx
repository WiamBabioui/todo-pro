// pages/RegisterPage.jsx
// Page d'inscription — formulaire contrôlé

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/usersService";
import Spinner from "../components/Spinner";

export default function RegisterPage() {
  const navigate = useNavigate();

  // ── State du formulaire contrôlé ──────────────────────────
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ── Soumission ────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await registerUser(formData);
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
          <p className="auth-subtitle">Créer un nouveau compte</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="form-body">
              <h2 style={{ fontSize: 18 }}>Inscription</h2>

              <div className="form-group">
                <label className="form-label" htmlFor="name">Nom complet</label>
                <input
                  id="name"
                  name="name"
                  placeholder="Jean Dupont"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoFocus
                />
              </div>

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
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">Mot de passe</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="min. 6 caractères"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </div>

              {error && <p className="form-error">⚠ {error}</p>}

              <button
                className="btn btn-primary"
                type="submit"
                disabled={loading}
                style={{ width: "100%", justifyContent: "center" }}
              >
                {loading ? <Spinner /> : "Créer mon compte →"}
              </button>
            </div>
          </form>

          <div className="auth-footer">
            Déjà inscrit ?{" "}
            <button type="button" onClick={() => navigate("/login")}>
              Se connecter
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
