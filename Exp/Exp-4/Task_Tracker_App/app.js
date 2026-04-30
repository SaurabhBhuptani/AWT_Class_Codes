const http = require("http");
const url = require("url");
const db = require("./db");

const PORT = 3000;

/* Helper: Send JSON response */
const sendResponse = (res, status, data) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
};

/* Helper: Parse request body */
const parseBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch {
                reject("Invalid JSON");
            }
        });
    });
};

const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const method = req.method;

    try {
        /* GET /tasks */
        if (method === "GET" && path === "/tasks") {
            db.all("SELECT * FROM tasks", [], (err, rows) => {
                if (err) return sendResponse(res, 500, { error: "Database error" });
                sendResponse(res, 200, rows);
            });
        }

        /* POST /tasks */
        else if (method === "POST" && path === "/tasks") {
            const body = await parseBody(req);
            const { title } = body;

            if (!title) {
                return sendResponse(res, 400, { error: "Title is required" });
            }

            db.run("INSERT INTO tasks (title) VALUES (?)", [title], function (err) {
                if (err) return sendResponse(res, 500, { error: "Insert failed" });

                sendResponse(res, 201, {
                    id: this.lastID,
                    title,
                    status: "pending"
                });
            });
        }

        /* PUT /tasks/:id */
        else if (method === "PUT" && path.startsWith("/tasks/")) {
            const id = path.split("/")[2];
            const body = await parseBody(req);
            const { title, status } = body;

            if (!title || !status) {
                return sendResponse(res, 400, { error: "Title and status required" });
            }

            db.run(
                "UPDATE tasks SET title=?, status=? WHERE id=?",
                [title, status, id],
                function (err) {
                    if (err) return sendResponse(res, 500, { error: "Update failed" });

                    if (this.changes === 0) {
                        return sendResponse(res, 404, { error: "Task not found" });
                    }

                    sendResponse(res, 200, { message: "Updated successfully" });
                }
            );
        }

        /* DELETE /tasks/:id */
        else if (method === "DELETE" && path.startsWith("/tasks/")) {
            const id = path.split("/")[2];

            db.run("DELETE FROM tasks WHERE id=?", [id], function (err) {
                if (err) return sendResponse(res, 500, { error: "Delete failed" });

                if (this.changes === 0) {
                    return sendResponse(res, 404, { error: "Task not found" });
                }

                sendResponse(res, 200, { message: "Deleted successfully" });
            });
        }

        /* Route not found */
        else {
            sendResponse(res, 404, { error: "Route not found" });
        }
    } catch (err) {
        sendResponse(res, 500, { error: err.toString() });
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});