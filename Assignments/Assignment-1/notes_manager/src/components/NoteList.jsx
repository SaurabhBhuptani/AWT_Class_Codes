import React from "react";
import NoteCard from "./NoteCard";

function NoteList({ notes, onEdit, onDelete }) {
  if (!notes.length) {
    return (
      <div className="empty-state">
        <h3>No notes yet</h3>
        <p>Create your first note using the form.</p>
      </div>
    );
  }

  return (
    <section className="notes-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </section>
  );
}

export default NoteList;