// components/StatsBar.jsx
// Barre de statistiques calculées à partir de la liste de tâches

import { isOverdue } from "../utils/helpers";

export default function StatsBar({ tasks }) {
  const total   = tasks.length;
  const done    = tasks.filter((t) => t.isDone).length;
  const pending = tasks.filter((t) => !t.isDone).length;
  const overdue = tasks.filter((t) => isOverdue(t.dueDate, t.isDone)).length;
  const high    = tasks.filter((t) => t.priority === "High" && !t.isDone).length;

  const stats = [
    { val: total,   lbl: "Total" },
    { val: pending, lbl: "En cours" },
    { val: done,    lbl: "Terminées" },
    { val: overdue, lbl: "En retard" },
    { val: high,    lbl: "Haute priorité" },
  ];

  return (
    <div className="stats-bar">
      {stats.map((s) => (
        <div key={s.lbl} className="stat-card">
          <div className="stat-val">{s.val}</div>
          <div className="stat-lbl">{s.lbl}</div>
        </div>
      ))}
    </div>
  );
}
