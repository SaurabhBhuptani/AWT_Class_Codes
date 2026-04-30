import React, { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

const App = () => {
  const [sessions, setSessions] = useState([]);
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [hours, setHours] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const res = await API.get("/sessions");
      setSessions(res.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const addSession = async () => {
    setError("");

    if (!subject || !topic || !hours) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);
      await API.post("/sessions", {
        subject,
        topic,
        hours: Number(hours)
      });

      setSubject("");
      setTopic("");
      setHours("");

      fetchSessions();
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const markComplete = async (id) => {
    try {
      await API.put(`/sessions/${id}`, { status: "completed" });
      fetchSessions();
    } catch (err) {
      setError(err);
    }
  };

  const deleteSession = async (id) => {
    try {
      await API.delete(`/sessions/${id}`);
      fetchSessions();
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="container">
      <h1>Study Manager</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading...</p>}

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <input
        placeholder="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <input
        type="number"
        placeholder="Hours"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />

      <button onClick={addSession}>Add Session</button>

      <ul>
        {sessions.map((s) => (
          <li key={s.id}>
            <b>{s.subject}</b> - {s.topic} ({s.hours} hrs) [{s.status}]
            <button onClick={() => markComplete(s.id)}>✔</button>
            <button onClick={() => deleteSession(s.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;