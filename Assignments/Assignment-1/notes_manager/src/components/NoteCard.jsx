import React from "react";

function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="note-card-top">
        <div>
          <span className="pill">{note.category}</span>
          <h3>{note.title}</h3>
        </div>
      </div>

      <p className="note-content">{note.content}</p>

      <div className="note-footer">
        <small>
          Updated:{" "}
          {note.updatedAt?.toDate
            ? note.updatedAt.toDate().toLocaleString()
            : "—"}
        </small>

        <div className="card-actions">
          <button className="secondary-btn" onClick={() => onEdit(note)}>
            Edit
          </button>
          <button className="danger-btn" onClick={() => onDelete(note.id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default NoteCard;