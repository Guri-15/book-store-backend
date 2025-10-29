import Blog from "../models/Blogs.js";

// List with pagination & search
export const getAllBlogs = async ({ page = 1, limit = 10, q, tag }) => {
    const skip = (page - 1) * limit;
    const filter = {};

    if (q) { // search in title/content/author
        filter.$or = [
            { title: { $regex: q, $options: "i" } },
            { content: { $regex: q, $options: "i" } },
            { author: { $regex: q, $options: "i" } }
        ];
    }

    if (tag) {
        filter.tags = tag;
    }

    const [items, total] = await Promise.all([
        Blog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
        Blog.countDocuments(filter)
    ]);

    return {
        items,
        meta: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / limit) }
    };
};

export const getBlogById = async (id) => {
    return await Blog.findById(id);
};

export const createBlog = async (data) => {
    // set publishedAt if published true
    if (data.published && !data.publishedAt) data.publishedAt = new Date();
    const blog = new Blog(data);
    return await blog.save();
};

export const updateBlog = async (id, data) => {
    if (data.published && !data.publishedAt) data.publishedAt = new Date();
    if (data.published === false) data.publishedAt = null;
    return await Blog.findByIdAndUpdate(id, data, { new: true });
};

export const deleteBlog = async (id) => {
    return await Blog.findByIdAndDelete(id);
};

// add comment
export const addComment = async (id, comment) => {
    const blog = await Blog.findById(id);
    if (!blog) return null;
    blog.comments.push(comment);
    await blog.save();
    return blog;
};
