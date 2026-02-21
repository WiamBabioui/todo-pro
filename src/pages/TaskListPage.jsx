// pages/TaskListPage.jsx
// Page principale — liste des tâches avec filtres, tri, CRUD

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { getItems, updateItem, deleteItem } from "../services/tasksService";
import { isOverdue } from "../utils/helpers";

import Navbar          from "../components/Navbar";
import StatsBar        from "../components/StatsBar";
import TaskRow         from "../components/TaskRow";
import Toast           from "../components/Toast";
import ConfirmDialog   from "../components/ConfirmDialog";
import Spinner         from "../components/Spinner";

export default function TaskListPage() {
  const navigate = useNavigate();

  // ── Récupération de l'utilisateur connecté ────────────────
  const user = JSON.parse(sessionStorage.getItem("currentUser") || "null");

  // ── State principal ───────────────────────────────────────
  const [tasks,          setTasks]          = useState([]);
  const [loading,        setLoading]        = useState(true);
  const [search,         setSearch]         = useState("");
  const [filterStatus,   setFilterStatus]   = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [sortBy,         setSortBy]         = useState("dueDate");
  const [deleteTarget,   setDeleteTarget]   = useState(null);
  const [toast,          setToast]          = useState(null);

  // ── Chargement des tâches au montage ─────────────────────
  useEffect(() => {
    getItems().then((data) => {
      setTasks(data);
      setLoading(false);
    });
  }, []);

  // ── Helpers ───────────────────────────────────────────────
  const showToast = (message, type = "success") =>
    setToast({ message, type });

  const handleLogout = () => {
    sessionStorage.removeItem("currentUser");
    navigate("/login");
  };

  // ── Marquer comme terminée / rouvrir ─────────────────────
  const handleToggle = async (task) => {
    const updated = await updateItem(task.id, { ...task, isDone: !task.isDone });
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    showToast(updated.isDone ? "✓ Tâche marquée comme terminée" : "↩ Tâche rouverte");
  };

  // ── Supprimer ─────────────────────────────────────────────
  const handleDeleteConfirm = async () => {
    await deleteItem(deleteTarget.id);
    setTasks((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    showToast("🗑 Tâche supprimée", "error");
    setDeleteTarget(null);
  };

  // ── Filtrer + trier ───────────────────────────────────────
  const filtered = tasks
    .filter((t) => {
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        (t.description || "").toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        filterStatus === "all"     ? true
        : filterStatus === "done"    ? t.isDone
        : filterStatus === "pending" ? !t.isDone
        : isOverdue(t.dueDate, t.isDone); // "overdue"

      const matchPriority =
        filterPriority === "all" || t.priority === filterPriority;

      return matchSearch && matchStatus && matchPriority;
    })
    .sort((a, b) => {
      if (sortBy === "priority") {
        const order = { High: 0, Medium: 1, Low: 2 };
        return order[a.priority] - order[b.priority];
      }
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "dueDate") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      return 0;
    });

  // ── Rendu ─────────────────────────────────────────────────
  return (
    <div className="app-layout">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="main-content fade-in">

        {/* ── Notifications ────────────────── */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}

        {/* ── Confirmation suppression ──────── */}
        {deleteTarget && (
          <ConfirmDialog
            title="Supprimer la tâche"
            message={`Êtes-vous sûr de vouloir supprimer "${deleteTarget.title}" ? Cette action est irréversible.`}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeleteTarget(null)}
          />
        )}

        {/* ── En-tête de page ──────────────── */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Mes tâches</h1>
            <p className="page-subtitle">
              // Tableau de bord ·{" "}
              {new Date().toLocaleDateString("fr-FR", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/tasks/new")}
          >
            ✚ Nouvelle tâche
          </button>
        </div>

        {/* ── Statistiques ─────────────────── */}
        <StatsBar tasks={tasks} />

        {/* ── Toolbar : recherche + filtres ─── */}
        <div className="toolbar">
          <input
            type="text"
            placeholder="🔍  Rechercher une tâche…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ maxWidth: 260 }}
          />

          <div className="filter-pills">
            {[
              { key: "all",     label: "Toutes" },
              { key: "pending", label: "En cours" },
              { key: "done",    label: "Terminées" },
              { key: "overdue", label: "En retard" },
            ].map((f) => (
              <button
                key={f.key}
                className={`filter-pill ${filterStatus === f.key ? "active" : ""}`}
                onClick={() => setFilterStatus(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="all">Priorité : Toutes</option>
              <option value="High">Haute</option>
              <option value="Medium">Moyenne</option>
              <option value="Low">Basse</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="dueDate">Trier : Échéance</option>
              <option value="priority">Trier : Priorité</option>
              <option value="title">Trier : Titre</option>
            </select>
          </div>
        </div>

        {/* ── Table HTML principale ─────────── */}
        <div className="card">
          {loading ? (
            <div style={{ textAlign: "center", padding: 64, color: "var(--text-muted)" }}>
              <Spinner />
              <div style={{ marginTop: 16 }}>Chargement…</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="big">📭</div>
              <p>
                {tasks.length === 0
                  ? "Aucune tâche pour le moment."
                  : "Aucune tâche ne correspond aux filtres."}
              </p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Priorité</th>
                  <th>Échéance</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((task, i) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    delay={i * 40}
                    onEdit={(t) => navigate(`/tasks/${t.id}/edit`)}
                    onDelete={setDeleteTarget}
                    onToggle={handleToggle}
                  />
                ))}
              </tbody>
            </table>
          )}

          {/* ── Footer de la table ───────────── */}
          {filtered.length > 0 && (
            <div
              style={{
                padding: "12px 16px",
                borderTop: "1px solid var(--border)",
                fontSize: 11,
                color: "var(--text-dim)",
              }}
            >
              {filtered.length} tâche{filtered.length > 1 ? "s" : ""} affichée
              {filtered.length > 1 ? "s" : ""} sur {tasks.length}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
