// components/TaskRow.jsx
// Ligne de tableau représentant une tâche unique.
// Props reçues du composant parent (TaskListPage).

import PriorityBadge from "./PriorityBadge";
import { formatDate, isOverdue } from "../utils/helpers";

export default function TaskRow({ task, onEdit, onDelete, onToggle, delay = 0 }) {
  const overdue = isOverdue(task.dueDate, task.isDone);

  return (
    <tr
      className={task.isDone ? "done-row" : ""}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* ── Titre + description ─────────────── */}
      <td>
        <label className="check-wrap">
          <input
            type="checkbox"
            checked={task.isDone}
            onChange={() => onToggle(task)}
            aria-label={`Marquer "${task.title}" comme terminée`}
          />
          <div>
            <div className={`task-title-cell ${task.isDone ? "done" : ""}`}>
              {task.title}
            </div>
            {task.description && (
              <div className="task-desc">{task.description}</div>
            )}
          </div>
        </label>
      </td>

      {/* ── Priorité ───────────────────────── */}
      <td>
        <PriorityBadge priority={task.priority} />
      </td>

      {/* ── Date d'échéance ────────────────── */}
      <td>
        <span style={{ color: overdue ? "var(--red)" : "var(--text-muted)" }}>
          {overdue && "⚠ "}
          {formatDate(task.dueDate)}
        </span>
      </td>

      {/* ── Statut ─────────────────────────── */}
      <td>
        {task.isDone ? (
          <span className="badge" style={{ background: "rgba(76,175,80,0.1)", color: "var(--green)" }}>
            ✓ Terminée
          </span>
        ) : overdue ? (
          <span className="badge" style={{ background: "rgba(255,77,77,0.1)", color: "var(--red)" }}>
            En retard
          </span>
        ) : (
          <span className="badge" style={{ background: "var(--surface2)", color: "var(--text-muted)" }}>
            En cours
          </span>
        )}
      </td>

      {/* ── Actions ────────────────────────── */}
      <td>
        <div className="action-btns">
          <button
            className="btn btn-secondary btn-icon"
            onClick={() => onEdit(task)}
            title="Éditer"
          >
            ✎
          </button>
          <button
            className="btn btn-danger btn-icon"
            onClick={() => onDelete(task)}
            title="Supprimer"
          >
            ✕
          </button>
        </div>
      </td>
    </tr>
  );
}
