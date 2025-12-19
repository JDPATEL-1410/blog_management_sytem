import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title'],
            trim: true,
            maxlength: [200, 'Title cannot be more than 200 characters'],
        },
        description: {
            type: String,
            required: [true, 'Please provide a description'],
            trim: true,
            maxlength: [500, 'Description cannot be more than 500 characters'],
        },
        content: {
            type: String,
            required: [true, 'Please provide content'],
        },
        category: {
            type: String,
            required: [true, 'Please provide a category'],
            enum: [
                'Technology',
                'Lifestyle',
                'Travel',
                'Food',
                'Health',
                'Business',
                'Education',
                'Entertainment',
                'Sports',
                'Other',
            ],
        },
        tags: {
            type: [String],
            default: [],
        },
        coverImage: {
            type: String,
            default: '',
        },
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        status: {
            type: String,
            enum: ['draft', 'published'],
            default: 'draft',
        },
        views: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Index for search functionality
blogSchema.index({ title: 'text', description: 'text', content: 'text' });

const Blog = mongoose.model('Blog', blogSchema, 'Blogs');

export default Blog;
