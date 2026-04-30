const express = require("express");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Task Tracker API is running...");
});

// GET all tasks
app.get("/tasks", (req, res) => {
    db.all("SELECT * FROM tasks", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// ADD task
app.post("/tasks", (req, res) => {
    const { title } = req.body;

    db.run("INSERT INTO tasks (title) VALUES (?)", [title], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, title, status: "pending" });
    });
});

// UPDATE task
app.put("/tasks/:id", (req, res) => {
    const { title, status } = req.body;

    db.run(
        "UPDATE tasks SET title=?, status=? WHERE id=?",
        [title, status, req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Task updated" });
        }
    );
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
    db.run("DELETE FROM tasks WHERE id=?", [req.params.id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Task deleted" });
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});