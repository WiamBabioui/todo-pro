// components/PriorityBadge.jsx
// Badge coloré selon la priorité (Low / Medium / High)

import { PRIORITY_CONFIG } from "../utils/helpers";

export default function PriorityBadge({ priority }) {
  const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.Low;

  return (
    <span
      className="badge"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      <span className="badge-dot" style={{ background: cfg.dot }} />
      {cfg.label}
    </span>
  );
}
