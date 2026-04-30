import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState(["Math", "Science", "English"]);
  const [newSubject, setNewSubject] = useState("");
  const [form, setForm] = useState({ name: "", marks: {} });
  const [editingId, setEditingId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students") || "[]");
    const subData = JSON.parse(localStorage.getItem("subjects") || "null");
    setStudents(data);
    if (subData) setSubjects(subData);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  const handleMarksChange = (subject, value) => {
    setForm({
      ...form,
      marks: { ...form.marks, [subject]: value },
    });
  };

  const addSubject = () => {
    if (!newSubject.trim() || subjects.includes(newSubject)) return;
    setSubjects([...subjects, newSubject]);
    setNewSubject("");
  };

  const removeSubject = (sub) => {
    setSubjects(subjects.filter((s) => s !== sub));

    setStudents(
      students.map((stu) => {
        const updatedMarks = { ...stu.marks };
        delete updatedMarks[sub];
        return { ...stu, marks: updatedMarks };
      })
    );
  };

  const calculateGrade = (avg) => {
    if (avg >= 90) return "A+";
    if (avg >= 75) return "A";
    if (avg >= 60) return "B";
    if (avg >= 50) return "C";
    return "F";
  };

  const addOrUpdateStudent = () => {
    if (!form.name) return;

    const marksArray = subjects.map((sub) => Number(form.marks[sub] || 0));
    const avg =
      marksArray.length > 0
        ? marksArray.reduce((a, b) => a + b, 0) / marksArray.length
        : 0;

    const grade = calculateGrade(avg);

    if (editingId) {
      setStudents(
        students.map((s) =>
          s.id === editingId
            ? { ...s, name: form.name, marks: form.marks, avg, grade }
            : s
        )
      );
      setEditingId(null);
    } else {
      setStudents([
        ...students,
        { id: Date.now(), name: form.name, marks: form.marks, avg, grade },
      ]);
    }

    setForm({ name: "", marks: {} });
  };

  const editStudent = (student) => {
    setForm({ name: student.name, marks: student.marks });
    setEditingId(student.id);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="container">
      <h1>Student Result Management</h1>

      {/* Subject Section */}
      <div className="card">
        <h3>Subjects</h3>
        <input
          type="text"
          placeholder="New Subject"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
        />
        <button onClick={addSubject}>Add Subject</button>

        <div className="subjects">
          {subjects.map((sub) => (
            <span key={sub} className="subject">
              {sub}
              <button onClick={() => removeSubject(sub)}>x</button>
            </span>
          ))}
        </div>
      </div>

      {/* Student Form */}
      <div className="card">
        <h3>{editingId ? "Edit Student" : "Add Student"}</h3>
        <input
          type="text"
          placeholder="Student Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        {subjects.map((sub) => (
          <input
            key={sub}
            type="number"
            placeholder={sub}
            value={form.marks[sub] || ""}
            onChange={(e) => handleMarksChange(sub, e.target.value)}
          />
        ))}

        <button onClick={addOrUpdateStudent}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Student List */}
      <div className="card">
        <h3>Student Results</h3>

        {students.map((s) => (
          <div key={s.id} className="student">
            <strong>{s.name}</strong>

            {subjects.map((sub) => (
              <p key={sub}>
                {sub}: {s.marks[sub] || 0}
              </p>
            ))}

            <p>Average: {s.avg.toFixed(2)}</p>
            <p>Grade: {s.grade}</p>

            <button onClick={() => editStudent(s)}>Edit</button>
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}