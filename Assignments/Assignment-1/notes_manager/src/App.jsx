import React, { useEffect, useMemo, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    const q = query(collection(db, "notes"), orderBy("updatedAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        setNotes(items);
      },
      (err) => {
        setError(err.message);
      }
    );

    return () => unsubscribe();
  }, []);

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "All" || note.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [notes, search, filter]);

  const handleCreateOrUpdate = async (form) => {
    setError("");
    setLoading(true);

    try {
      if (editingNote) {
        await updateDoc(doc(db, "notes", editingNote.id), {
          ...form,
          updatedAt: serverTimestamp(),
        });
        setEditingNote(null);
      } else {
        await addDoc(collection(db, "notes"), {
          ...form,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteDoc(doc(db, "notes", id));
      if (editingNote?.id === id) setEditingNote(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-shell">
      <div className="hero">
        <div>
          <p className="eyebrow">Simple Firebase CRUD App</p>
          <h1>Notes Manager</h1>
          <p className="hero-text">
            Create, edit, search, filter, and delete notes in Firestore.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>{notes.length}</strong>
            <span>Total Notes</span>
          </div>
          <div className="stat">
            <strong>{filteredNotes.length}</strong>
            <span>Visible</span>
          </div>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="layout">
        <NoteForm
          onSubmit={handleCreateOrUpdate}
          editingNote={editingNote}
          onCancelEdit={() => setEditingNote(null)}
          loading={loading}
        />

        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Your data</p>
              <h2>Saved Notes</h2>
            </div>
          </div>

          <NoteList
            notes={filteredNotes}
            onEdit={setEditingNote}
            onDelete={handleDelete}
          />
        </section>
      </div>
    </div>
  );
}

export default App;