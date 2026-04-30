const Task = require("../models/Task");

const createTask = async (req, res) => {
    try {
        const {
            title,
            description = "",
            category = "Work",
            priority = "Medium",
            status = "Todo",
            dueDate = null,
            tags = [],
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title is required",
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description: description.trim(),
            category,
            priority,
            status,
            dueDate: dueDate || null,
            tags: Array.isArray(tags)
                ? tags.map((tag) => String(tag).trim()).filter(Boolean)
                : [],
        });

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create task",
            error: error.message,
        });
    }
};

const getTasks = async (req, res) => {
    try {
        const {
            search = "",
            category = "All",
            priority = "All",
            status = "All",
            sortBy = "createdAt",
            order = "desc",
        } = req.query;

        const query = {};

        if (search.trim()) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { category: { $regex: search, $options: "i" } },
                { priority: { $regex: search, $options: "i" } },
                { status: { $regex: search, $options: "i" } },
                { tags: { $in: [new RegExp(search, "i")] } },
            ];
        }

        if (category !== "All") query.category = category;
        if (priority !== "All") query.priority = priority;
        if (status !== "All") query.status = status;

        const sortObject = {};
        sortObject[sortBy] = order === "asc" ? 1 : -1;

        const tasks = await Task.find(query).sort(sortObject);

        return res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch tasks",
            error: error.message,
        });
    }
};

const getTaskStats = async (req, res) => {
    try {
        const total = await Task.countDocuments();

        const statusStats = await Task.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 },
                },
            },
        ]);

        const priorityStats = await Task.aggregate([
            {
                $group: {
                    _id: "$priority",
                    count: { $sum: 1 },
                },
            },
        ]);

        const toMap = (arr) =>
            arr.reduce((acc, item) => {
                acc[item._id] = item.count;
                return acc;
            }, {});

        return res.status(200).json({
            success: true,
            data: {
                total,
                status: {
                    Todo: toMap(statusStats).Todo || 0,
                    "In Progress": toMap(statusStats)["In Progress"] || 0,
                    Done: toMap(statusStats).Done || 0,
                },
                priority: {
                    Low: toMap(priorityStats).Low || 0,
                    Medium: toMap(priorityStats).Medium || 0,
                    High: toMap(priorityStats).High || 0,
                },
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch task stats",
            error: error.message,
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete task",
            error: error.message,
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskStats,
    deleteTask,
};