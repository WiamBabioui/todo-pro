// components/ConfirmDialog.jsx
// Dialog de confirmation avant suppression

export default function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  return (
    // Cliquer sur l'overlay ferme le dialog
    <div className="overlay" onClick={onCancel}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3>🗑 {title}</h3>
        <p>{message}</p>
        <div className="dialog-btns">
          <button className="btn btn-ghost" onClick={onCancel}>
            Annuler
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
