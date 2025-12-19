import { Link } from 'react-router-dom';
import { FiEdit, FiTrash2, FiEye, FiCalendar } from 'react-icons/fi';
import { formatDate } from '../../utils/helpers';

const BlogTable = ({ blogs, onDelete, isLoading = false }) => {
    const handleDelete = (id, title) => {
        if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
            onDelete(id);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <div className="loader"></div>
            </div>
        );
    }

    if (!blogs || blogs.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No blogs found</p>
                <Link to="/dashboard/create" className="btn btn-primary mt-4 inline-block">
                    Create Your First Blog
                </Link>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg overflow-hidden shadow-md">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                            Title
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                            Category
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                            Status
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                            Views
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                            Created
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {blogs.map((blog) => (
                        <tr key={blog._id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                    {blog.coverImage && (
                                        <img
                                            src={`http://localhost:5000${blog.coverImage}`}
                                            alt={blog.title}
                                            className="w-12 h-12 object-cover rounded"
                                        />
                                    )}
                                    <div>
                                        <p className="font-medium text-gray-900">{blog.title}</p>
                                        <p className="text-sm text-gray-500 truncate max-w-xs">
                                            {blog.description}
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full">
                                    {blog.category}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <span
                                    className={`px-3 py-1 text-sm rounded-full ${blog.status === 'published'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-yellow-100 text-yellow-700'
                                        }`}
                                >
                                    {blog.status}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center space-x-1 text-gray-600">
                                    <FiEye size={16} />
                                    <span>{blog.views || 0}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center space-x-1 text-gray-600 text-sm">
                                    <FiCalendar size={14} />
                                    <span>{formatDate(blog.createdAt)}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                    <Link
                                        to={`/blogs/${blog._id}`}
                                        className="text-gray-600 hover:text-primary-600 transition-colors"
                                        title="View"
                                    >
                                        <FiEye size={18} />
                                    </Link>
                                    <Link
                                        to={`/dashboard/edit/${blog._id}`}
                                        className="text-gray-600 hover:text-blue-600 transition-colors"
                                        title="Edit"
                                    >
                                        <FiEdit size={18} />
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(blog._id, blog.title)}
                                        className="text-gray-600 hover:text-red-600 transition-colors"
                                        title="Delete"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BlogTable;
