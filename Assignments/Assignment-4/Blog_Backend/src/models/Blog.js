const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: [120, "Title cannot exceed 120 characters"],
        },
        author: {
            type: String,
            required: [true, "Author is required"],
            trim: true,
            maxlength: [80, "Author cannot exceed 80 characters"],
        },
        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true,
            default: "General",
        },
        excerpt: {
            type: String,
            required: [true, "Excerpt is required"],
            trim: true,
            maxlength: [250, "Excerpt cannot exceed 250 characters"],
        },
        content: {
            type: String,
            required: [true, "Content is required"],
            trim: true,
        },
        imageUrl: {
            type: String,
            trim: true,
            default: "",
        },
        tags: {
            type: [String],
            default: [],
        },
        published: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

blogSchema.index({ title: "text", author: "text", category: "text", tags: "text" });

module.exports = mongoose.model("Blog", blogSchema);