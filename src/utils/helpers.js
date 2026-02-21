// ============================================================
//  utils/helpers.js  — Fonctions utilitaires pures
// ============================================================

export const PRIORITY_CONFIG = {
  High:   { label: "Haute",   color: "#ff4d4d", bg: "rgba(255,77,77,0.12)",  dot: "#ff4d4d" },
  Medium: { label: "Moyenne", color: "#f5a623", bg: "rgba(245,166,35,0.12)", dot: "#f5a623" },
  Low:    { label: "Basse",   color: "#4caf50", bg: "rgba(76,175,80,0.12)",  dot: "#4caf50" },
};

// Formate une date ISO "2026-02-22" → "22/02/2026"
export function formatDate(d) {
  if (!d) return "—";
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y}`;
}

// Retourne true si la tâche est en retard (non terminée et date dépassée)
export function isOverdue(dueDate, isDone) {
  if (isDone || !dueDate) return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
}
