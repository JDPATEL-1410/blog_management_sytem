import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import BlogTable from '../../components/blog/BlogTable';
import Loader from '../../components/common/Loader';
import { toast } from 'react-toastify';
import { FiPlusCircle } from 'react-icons/fi';

const BlogTablePage = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({});
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        fetchBlogs();
    }, [currentPage]);

    const fetchBlogs = async () => {
        setLoading(true);
        try {
            const response = await blogAPI.getMyBlogs({ page: currentPage, limit: 10 });
            if (response.data.success) {
                setBlogs(response.data.blogs);
                setPagination({
                    total: response.data.total,
                    totalPages: response.data.totalPages,
                    currentPage: response.data.currentPage,
                });
            }
        } catch (error) {
            toast.error('Failed to fetch blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await blogAPI.delete(id);
            if (response.data.success) {
                toast.success('Blog deleted successfully!');
                fetchBlogs();
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to delete blog';
            toast.error(message);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
                        My Blogs
                    </h1>
                    <p className="text-gray-600">
                        Manage all your blog posts ({pagination.total || 0} total)
                    </p>
                </div>
                <Link to="/dashboard/create" className="btn btn-primary">
                    <FiPlusCircle className="inline mr-2" />
                    Create New Blog
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
                <BlogTable blogs={blogs} onDelete={handleDelete} isLoading={loading} />

                {/* Pagination */}
                {pagination.totalPages > 1 && !loading && (
                    <div className="flex justify-center items-center space-x-2 mt-6">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        {[...Array(pagination.totalPages)].map((_, index) => (
                            <button
                                key={index + 1}
                                onClick={() => setCurrentPage(index + 1)}
                                className={`px-4 py-2 rounded-lg ${currentPage === index + 1
                                        ? 'bg-primary-600 text-white'
                                        : 'border border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {index + 1}
                            </button>
                        ))}

                        <button
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(prev + 1, pagination.totalPages))
                            }
                            disabled={currentPage === pagination.totalPages}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BlogTablePage;
