// pages/TaskFormPage.jsx
// Page de formulaire — Ajout ET Édition d'une tâche
// Route /tasks/new      → mode Ajout
// Route /tasks/:id/edit → mode Édition (pré-remplissage)

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { createItem, updateItem, getItems } from "../services/tasksService";
import { PRIORITY_CONFIG, formatDate } from "../utils/helpers";

import Navbar        from "../components/Navbar";
import PriorityBadge from "../components/PriorityBadge";
import Spinner       from "../components/Spinner";

// Valeurs initiales pour un nouveau formulaire
const EMPTY_FORM = {
  title:       "",
  description: "",
  priority:    "Medium",
  dueDate:     "",
};

export default function TaskFormPage() {
  const navigate   = useNavigate();
  const { id }     = useParams();       // présent seulement en mode édition
  const isEditMode = Boolean(id);

  const user = JSON.parse(sessionStorage.getItem("currentUser") || "null");

  // ── State ─────────────────────────────────────────────────
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading,  setLoading]  = useState(false);
  const [fetching, setFetching] = useState(isEditMode); // chargement initial en édition

  // ── Pré-remplissage en mode Édition ──────────────────────
  useEffect(() => {
    if (!isEditMode) return;

    getItems().then((tasks) => {
      const task = tasks.find((t) => t.id === Number(id));
      if (task) {
        setFormData({
          title:       task.title,
          description: task.description || "",
          priority:    task.priority,
          dueDate:     task.dueDate || "",
        });
      } else {
        // Tâche introuvable → retour à la liste
        navigate("/tasks");
      }
      setFetching(false);
    });
  }, [id, isEditMode, navigate]);

  // ── Champ contrôlé générique ──────────────────────────────
  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ── Soumission ────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditMode) {
        await updateItem(Number(id), formData);
      } else {
        await createItem(formData);
      }
      navigate("/tasks");
    } finally {
      setLoading(false);
    }
  };

  // ── Loader initial (édition) ──────────────────────────────
  if (fetching) {
    return (
      <div className="app-layout">
        <Navbar user={user} onLogout={() => navigate("/login")} />
        <div className="main-content" style={{ textAlign: "center", paddingTop: 80 }}>
          <Spinner />
        </div>
      </div>
    );
  }

  // ── Rendu ─────────────────────────────────────────────────
  return (
    <div className="app-layout">
      <Navbar user={user} onLogout={() => { sessionStorage.removeItem("currentUser"); navigate("/login"); }} />

      <div className="main-content fade-in" style={{ maxWidth: 580 }}>

        {/* ── En-tête ───────────────────────── */}
        <div className="page-header">
          <div>
            <h1 className="page-title">
              {isEditMode ? "✎ Modifier la tâche" : "+ Nouvelle tâche"}
            </h1>
            <p className="page-subtitle">
              {isEditMode ? `ID #${id}` : "Remplissez le formulaire ci-dessous"}
            </p>
          </div>
          <button className="btn btn-ghost" onClick={() => navigate("/tasks")}>
            ← Retour
          </button>
        </div>

        {/* ── Formulaire ───────────────────── */}
        <div className="card">
          <form onSubmit={handleSubmit}>
            <div className="form-body">

              {/* Titre */}
              <div className="form-group">
                <label className="form-label" htmlFor="title">Titre *</label>
                <input
                  id="title"
                  name="title"
                  placeholder="Ex : Réviser React Hooks"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  autoFocus
                />
              </div>

              {/* Description */}
              <div className="form-group">
                <label className="form-label" htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Détails optionnels sur la tâche…"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              {/* Priorité + Date */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="priority">Priorité *</label>
                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    required
                  >
                    <option value="Low">🟢 Basse</option>
                    <option value="Medium">🟡 Moyenne</option>
                    <option value="High">🔴 Haute</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="dueDate">Date d'échéance</label>
                  <input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    value={formData.dueDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Aperçu live */}
              {formData.title && (
                <div
                  style={{
                    background: "var(--surface2)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <PriorityBadge priority={formData.priority} />
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 14 }}>
                    {formData.title}
                  </div>
                  {formData.dueDate && (
                    <div style={{ color: "var(--text-muted)", fontSize: 12, marginLeft: "auto" }}>
                      📅 {formatDate(formData.dueDate)}
                    </div>
                  )}
                </div>
              )}

              {/* Boutons */}
              <div className="form-actions">
                <button className="btn btn-primary" type="submit" disabled={loading}>
                  {loading
                    ? <Spinner />
                    : isEditMode ? "💾 Enregistrer" : "✚ Créer la tâche"}
                </button>
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => navigate("/tasks")}
                >
                  Annuler
                </button>
              </div>

            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
