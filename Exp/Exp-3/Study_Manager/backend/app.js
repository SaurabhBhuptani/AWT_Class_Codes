const express = require("express");
const db = require("./db");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* Utility: Validate input */
const validateSession = (subject, topic, hours) => {
    if (!subject || !topic || hours === undefined) {
        return "All fields are required";
    }

    if (typeof subject !== "string" || typeof topic !== "string") {
        return "Invalid input type";
    }

    if (isNaN(hours) || Number(hours) <= 0) {
        return "Hours must be a positive number";
    }

    return null;
};

/* GET all sessions */
app.get("/sessions", (req, res, next) => {
    db.all("SELECT * FROM sessions", [], (err, rows) => {
        if (err) return next(err);
        res.json(rows);
    });
});

/* ADD session */
app.post("/sessions", (req, res, next) => {
    try {
        const { subject, topic, hours } = req.body;

        const error = validateSession(subject, topic, hours);
        if (error) {
            return res.status(400).json({ error });
        }

        db.run(
            "INSERT INTO sessions (subject, topic, hours) VALUES (?, ?, ?)",
            [subject, topic, Number(hours)],
            function (err) {
                if (err) return next(err);

                res.status(201).json({
                    id: this.lastID,
                    subject,
                    topic,
                    hours: Number(hours),
                    status: "planned"
                });
            }
        );
    } catch (err) {
        next(err);
    }
});

/* UPDATE status */
app.put("/sessions/:id", (req, res, next) => {
    try {
        const { status } = req.body;

        if (!["planned", "completed"].includes(status)) {
            return res.status(400).json({ error: "Invalid status value" });
        }

        db.run(
            "UPDATE sessions SET status=? WHERE id=?",
            [status, req.params.id],
            function (err) {
                if (err) return next(err);

                if (this.changes === 0) {
                    return res.status(404).json({ error: "Session not found" });
                }

                res.json({ message: "Status updated successfully" });
            }
        );
    } catch (err) {
        next(err);
    }
});

/* DELETE session */
app.delete("/sessions/:id", (req, res, next) => {
    db.run("DELETE FROM sessions WHERE id=?", [req.params.id], function (err) {
        if (err) return next(err);

        if (this.changes === 0) {
            return res.status(404).json({ error: "Session not found" });
        }

        res.json({ message: "Deleted successfully" });
    });
});

/* GLOBAL ERROR HANDLER */
app.use((err, req, res, next) => {
    console.error("Error:", err.message);

    res.status(500).json({
        error: "Internal Server Error"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});