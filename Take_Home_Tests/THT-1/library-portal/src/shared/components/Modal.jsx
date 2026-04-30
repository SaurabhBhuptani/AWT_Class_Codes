export default function Modal({ open, title, children, onClose, width = "920px" }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop">
      <button className="modal-backdrop" aria-label="Close modal" onClick={onClose} />
      <div className="modal" style={{ maxWidth: width }}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
