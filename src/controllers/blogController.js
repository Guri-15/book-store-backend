import * as blogService from "../services/blogServices.js";

// GET /api/blogs
export const getBlogs = async (req, res) => {
    try {
        const { page, limit, q, tag } = req.query;
        const result = await blogService.getAllBlogs({ page, limit, q, tag });
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET /api/blogs/:id
export const getBlog = async (req, res) => {
    try {
        const blog = await blogService.getBlogById(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });
        res.status(200).json(blog);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// POST /api/blogs
export const createBlog = async (req, res) => {
    try {
        const newBlog = await blogService.createBlog(req.body);
        res.status(201).json(newBlog);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// PUT /api/blogs/:id
export const updateBlog = async (req, res) => {
    try {
        const updated = await blogService.updateBlog(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: "Blog not found" });
        res.status(200).json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// DELETE /api/blogs/:id
export const deleteBlog = async (req, res) => {
    try {
        const deleted = await blogService.deleteBlog(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Blog not found" });
        res.status(200).json({ message: "Blog deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// POST /api/blogs/:id/comments
export const postComment = async (req, res) => {
    try {
        const result = await blogService.addComment(req.params.id, req.body);
        if (!result) return res.status(404).json({ message: "Blog not found" });
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
