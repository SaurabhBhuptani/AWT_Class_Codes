import React, { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  category: "General",
  content: "",
};

function NoteForm({ onSubmit, editingNote, onCancelEdit, loading }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingNote) {
      setForm({
        title: editingNote.title || "",
        category: editingNote.category || "General",
        content: editingNote.content || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingNote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!editingNote) setForm(emptyForm);
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Firebase CRUD</p>
          <h2>{editingNote ? "Edit Note" : "Create Note"}</h2>
        </div>
        {editingNote && (
          <button type="button" className="ghost-btn" onClick={onCancelEdit}>
            Cancel edit
          </button>
        )}
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <label>
          <span>Title</span>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter note title"
            required
          />
        </label>

        <label>
          <span>Category</span>
          <select name="category" value={form.category} onChange={handleChange}>
            <option>General</option>
            <option>Work</option>
            <option>Study</option>
            <option>Personal</option>
          </select>
        </label>

        <label className="full">
          <span>Content</span>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="Write your note here..."
            rows="6"
            required
          />
        </label>

        <div className="actions full">
          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Saving..." : editingNote ? "Update Note" : "Add Note"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default NoteForm;