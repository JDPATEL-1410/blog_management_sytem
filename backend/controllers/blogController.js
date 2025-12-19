import Blog from '../models/Blog.js';

// @desc    Get all blogs with pagination, search, and filter
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Build query
        let query = {};

        // Search functionality
        if (req.query.search) {
            query.$text = { $search: req.query.search };
        }

        // Filter by category
        if (req.query.category && req.query.category !== 'all') {
            query.category = req.query.category;
        }

        // Filter by status
        if (req.query.status) {
            query.status = req.query.status;
        } else {
            // By default, show only published blogs for public
            if (!req.user) {
                query.status = 'published';
            }
        }

        // Filter by author (for dashboard)
        if (req.query.author) {
            query.author = req.query.author;
        }

        // Sort options
        let sortOption = {};
        if (req.query.sort === 'oldest') {
            sortOption = { createdAt: 1 };
        } else if (req.query.sort === 'views') {
            sortOption = { views: -1 };
        } else {
            sortOption = { createdAt: -1 }; // Default: latest first
        }

        const blogs = await Blog.find(query)
            .populate('author', 'name email avatar')
            .sort(sortOption)
            .limit(limit)
            .skip(skip);

        const total = await Blog.countDocuments(query);

        res.status(200).json({
            success: true,
            count: blogs.length,
            total,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            blogs,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Get single blog by ID
// @route   GET /api/blogs/:id
// @access  Public
export const getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate(
            'author',
            'name email avatar bio'
        );

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
            });
        }

        // Increment views
        blog.views += 1;
        await blog.save();

        res.status(200).json({
            success: true,
            blog,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private
export const createBlog = async (req, res) => {
    try {
        const { title, description, content, category, tags, status } = req.body;

        // Validate required fields
        if (!title || !description || !content || !category) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields',
            });
        }

        // Handle cover image from upload
        let coverImage = '';
        if (req.file) {
            coverImage = `/uploads/${req.file.filename}`;
        }

        const blog = await Blog.create({
            title,
            description,
            content,
            category,
            tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map(tag => tag.trim())) : [],
            coverImage,
            author: req.user._id,
            status: status || 'draft',
        });

        const populatedBlog = await Blog.findById(blog._id).populate(
            'author',
            'name email avatar'
        );

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            blog: populatedBlog,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private
export const updateBlog = async (req, res) => {
    try {
        let blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
            });
        }

        // Check if user is the author
        if (blog.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this blog',
            });
        }

        const { title, description, content, category, tags, status } = req.body;

        // Update fields
        blog.title = title || blog.title;
        blog.description = description || blog.description;
        blog.content = content || blog.content;
        blog.category = category || blog.category;
        blog.status = status || blog.status;

        if (tags) {
            blog.tags = Array.isArray(tags) ? tags : tags.split(',').map(tag => tag.trim());
        }

        // Handle new cover image
        if (req.file) {
            blog.coverImage = `/uploads/${req.file.filename}`;
        }

        await blog.save();

        const updatedBlog = await Blog.findById(blog._id).populate(
            'author',
            'name email avatar'
        );

        res.status(200).json({
            success: true,
            message: 'Blog updated successfully',
            blog: updatedBlog,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private
export const deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
            });
        }

        // Check if user is the author
        if (blog.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this blog',
            });
        }

        await blog.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Get user's blogs
// @route   GET /api/blogs/my-blogs
// @access  Private
export const getMyBlogs = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const blogs = await Blog.find({ author: req.user._id })
            .populate('author', 'name email avatar')
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip(skip);

        const total = await Blog.countDocuments({ author: req.user._id });

        res.status(200).json({
            success: true,
            count: blogs.length,
            total,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            blogs,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
