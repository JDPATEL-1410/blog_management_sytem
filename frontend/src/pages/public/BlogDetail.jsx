import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import Loader from '../../components/common/Loader';
import { FiCalendar, FiUser, FiEye, FiTag, FiArrowLeft } from 'react-icons/fi';
import { formatDate, getImageUrl } from '../../utils/helpers';

const BlogDetail = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBlog();
    }, [id]);

    const fetchBlog = async () => {
        try {
            const response = await blogAPI.getById(id);
            if (response.data.success) {
                setBlog(response.data.blog);
            }
        } catch (error) {
            console.error('Error fetching blog:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <Loader fullScreen />;
    }

    if (!blog) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Blog not found</h2>
                    <Link to="/blogs" className="btn btn-primary">
                        Back to Blogs
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <Link
                    to="/blogs"
                    className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-8"
                >
                    <FiArrowLeft />
                    <span>Back to Blogs</span>
                </Link>

                <article className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Cover Image */}
                    {blog.coverImage && (
                        <div className="w-full h-96 overflow-hidden">
                            <img
                                src={getImageUrl(blog.coverImage)}
                                alt={blog.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    <div className="p-8 md:p-12">
                        {/* Category */}
                        <div className="mb-4">
                            <span className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-full">
                                {blog.category}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
                            {blog.title}
                        </h1>

                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                            <div className="flex items-center space-x-2 text-gray-600">
                                <FiUser />
                                <span className="font-medium">{blog.author?.name || 'Anonymous'}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-600">
                                <FiCalendar />
                                <span>{formatDate(blog.createdAt)}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-600">
                                <FiEye />
                                <span>{blog.views || 0} views</span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                            {blog.description}
                        </p>

                        {/* Tags */}
                        {blog.tags && blog.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-8">
                                {blog.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="flex items-center space-x-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                    >
                                        <FiTag size={14} />
                                        <span>{tag}</span>
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Content */}
                        <div
                            className="prose prose-lg max-w-none"
                            dangerouslySetInnerHTML={{ __html: blog.content }}
                        />

                        {/* Author Info */}
                        {blog.author && (
                            <div className="mt-12 pt-8 border-t border-gray-200">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-2xl">
                                        {blog.author.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">
                                            {blog.author.name}
                                        </h3>
                                        {blog.author.bio && (
                                            <p className="text-gray-600">{blog.author.bio}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </article>
            </div>
        </div>
    );
};

export default BlogDetail;
