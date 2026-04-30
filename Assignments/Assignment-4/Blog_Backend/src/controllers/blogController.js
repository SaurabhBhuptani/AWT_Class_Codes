const mongoose = require("mongoose");
const Blog = require("../models/Blog");

const parseTags = (tags) => {
    if (Array.isArray(tags)) {
        return tags.map((tag) => String(tag).trim()).filter(Boolean);
    }

    if (typeof tags === "string") {
        return tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean);
    }

    return [];
};

const buildFilter = (query) => {
    const filter = {};

    if (query.search && query.search.trim()) {
        const q = query.search.trim();
        filter.$or = [
            { title: { $regex: q, $options: "i" } },
            { author: { $regex: q, $options: "i" } },
            { category: { $regex: q, $options: "i" } },
            { tags: { $in: [new RegExp(q, "i")] } },
        ];
    }

    if (query.category && query.category !== "All") {
        filter.category = query.category;
    }

    if (query.published === "true") {
        filter.published = true;
    }

    if (query.published === "false") {
        filter.published = false;
    }

    return filter;
};

const getBlogs = async (req, res, next) => {
    try {
        const page = Math.max(parseInt(req.query.page || "1", 10), 1);
        const limit = Math.max(parseInt(req.query.limit || "6", 10), 1);
        const filter = buildFilter(req.query);

        const total = await Blog.countDocuments(filter);
        const totalPages = Math.max(Math.ceil(total / limit), 1);

        const blogs = await Blog.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            success: true,
            count: blogs.length,
            total,
            page,
            limit,
            totalPages,
            data: blogs,
        });
    } catch (error) {
        next(error);
    }
};

const getBlogById = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog id",
            });
        }

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }

        res.status(200).json({
            success: true,
            data: blog,
        });
    } catch (error) {
        next(error);
    }
};

const createBlog = async (req, res, next) => {
    try {
        const { title, author, category, excerpt, content, imageUrl, tags, published } = req.body;

        if (!title || !author || !category || !excerpt || !content) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: [
                    !title && { field: "title", message: "Title is required" },
                    !author && { field: "author", message: "Author is required" },
                    !category && { field: "category", message: "Category is required" },
                    !excerpt && { field: "excerpt", message: "Excerpt is required" },
                    !content && { field: "content", message: "Content is required" },
                ].filter(Boolean),
            });
        }

        const blog = await Blog.create({
            title: title.trim(),
            author: author.trim(),
            category: category.trim(),
            excerpt: excerpt.trim(),
            content: content.trim(),
            imageUrl: imageUrl?.trim() || "",
            tags: parseTags(tags),
            published: Boolean(published),
        });

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: blog,
        });
    } catch (error) {
        next(error);
    }
};

const updateBlog = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog id",
            });
        }

        const { title, author, category, excerpt, content, imageUrl, tags, published } = req.body;

        if (!title || !author || !category || !excerpt || !content) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: [
                    !title && { field: "title", message: "Title is required" },
                    !author && { field: "author", message: "Author is required" },
                    !category && { field: "category", message: "Category is required" },
                    !excerpt && { field: "excerpt", message: "Excerpt is required" },
                    !content && { field: "content", message: "Content is required" },
                ].filter(Boolean),
            });
        }

        const blog = await Blog.findByIdAndUpdate(
            req.params.id,
            {
                title: title.trim(),
                author: author.trim(),
                category: category.trim(),
                excerpt: excerpt.trim(),
                content: content.trim(),
                imageUrl: imageUrl?.trim() || "",
                tags: parseTags(tags),
                published: Boolean(published),
            },
            { new: true, runValidators: true }
        );

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            data: blog,
        });
    } catch (error) {
        next(error);
    }
};

const deleteBlog = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid blog id",
            });
        }

        const blog = await Blog.findByIdAndDelete(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog,
};