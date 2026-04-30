const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },
        description: {
            type: String,
            default: "",
            trim: true,
        },
        category: {
            type: String,
            enum: ["Work", "Personal", "Study", "Health", "Finance"],
            default: "Work",
        },
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
        },
        status: {
            type: String,
            enum: ["Todo", "In Progress", "Done"],
            default: "Todo",
        },
        dueDate: {
            type: Date,
            default: null,
        },
        tags: [
            {
                type: String,
                trim: true,
            },
        ],
    },
    { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);