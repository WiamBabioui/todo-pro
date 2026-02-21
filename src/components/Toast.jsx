// components/Toast.jsx
// Notification temporaire (3 secondes) — succès / erreur

import { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  // side effect : fermer automatiquement après 3s
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast ${type}`} role="alert">
      {message}
    </div>
  );
}
