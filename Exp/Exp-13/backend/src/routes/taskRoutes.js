const express = require("express");
const {
    createTask,
    getTasks,
    getTaskStats,
    deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.get("/", getTasks);
router.get("/stats", getTaskStats);
router.post("/", createTask);
router.delete("/:id", deleteTask);

module.exports = router;