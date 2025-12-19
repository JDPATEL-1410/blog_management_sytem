import { Link } from 'react-router-dom';
import { FiCalendar, FiUser, FiEye, FiTag } from 'react-icons/fi';
import { formatDate, truncateText, getImageUrl } from '../../utils/helpers';

const BlogCard = ({ blog }) => {
    return (
        <div className="card group animate-fade-in">
            {/* Cover Image */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={getImageUrl(blog.coverImage)}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                        {blog.category}
                    </span>
                </div>
                {blog.status === 'draft' && (
                    <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-yellow-500 text-white text-sm font-medium rounded-full">
                            Draft
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    <Link to={`/blogs/${blog._id}`}>{blog.title}</Link>
                </h3>

                <p className="text-gray-600 mb-4">
                    {truncateText(blog.description, 120)}
                </p>

                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {blog.tags.slice(0, 3).map((tag, index) => (
                            <span
                                key={index}
                                className="flex items-center space-x-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                            >
                                <FiTag size={12} />
                                <span>{tag}</span>
                            </span>
                        ))}
                    </div>
                )}

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                            <FiUser size={14} />
                            <span>{blog.author?.name || 'Anonymous'}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <FiCalendar size={14} />
                            <span>{formatDate(blog.createdAt)}</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-1">
                        <FiEye size={14} />
                        <span>{blog.views || 0} views</span>
                    </div>
                </div>

                {/* Read More Button */}
                <Link
                    to={`/blogs/${blog._id}`}
                    className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-medium"
                >
                    Read More →
                </Link>
            </div>
        </div>
    );
};

export default BlogCard;
