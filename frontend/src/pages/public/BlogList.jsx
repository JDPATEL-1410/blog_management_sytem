import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import BlogCard from '../../components/blog/BlogCard';
import Loader from '../../components/common/Loader';
import { FiSearch, FiFilter } from 'react-icons/fi';
import { categories } from '../../utils/helpers';

const BlogList = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({});
    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        category: searchParams.get('category') || '',
        sort: searchParams.get('sort') || 'latest',
        page: parseInt(searchParams.get('page')) || 1,
    });

    useEffect(() => {
        fetchBlogs();
    }, [filters]);

    const fetchBlogs = async () => {
        setLoading(true);
        try {
            const params = {
                ...filters,
                limit: 9,
            };
            const response = await blogAPI.getAll(params);
            if (response.data.success) {
                setBlogs(response.data.blogs);
                setPagination({
                    total: response.data.total,
                    totalPages: response.data.totalPages,
                    currentPage: response.data.currentPage,
                });
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value, page: 1 };
        setFilters(newFilters);
        updateURL(newFilters);
    };

    const handlePageChange = (page) => {
        const newFilters = { ...filters, page };
        setFilters(newFilters);
        updateURL(newFilters);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const updateURL = (filters) => {
        const params = {};
        Object.keys(filters).forEach((key) => {
            if (filters[key]) params[key] = filters[key];
        });
        setSearchParams(params);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
                        Explore Blogs
                    </h1>
                    <p className="text-xl text-gray-600">
                        Discover amazing stories from our community
                    </p>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Search */}
                        <div className="relative">
                            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search blogs..."
                                value={filters.search}
                                onChange={(e) => handleFilterChange('search', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <FiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <select
                                value={filters.category}
                                onChange={(e) => handleFilterChange('category', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort */}
                        <select
                            value={filters.sort}
                            onChange={(e) => handleFilterChange('sort', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                            <option value="latest">Latest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="views">Most Viewed</option>
                        </select>
                    </div>
                </div>

                {/* Results Count */}
                {!loading && (
                    <div className="mb-6 text-gray-600">
                        Found {pagination.total} blog{pagination.total !== 1 ? 's' : ''}
                    </div>
                )}

                {/* Blogs Grid */}
                {loading ? (
                    <Loader />
                ) : blogs.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                            {blogs.map((blog) => (
                                <BlogCard key={blog._id} blog={blog} />
                            ))}
                        </div>

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="flex justify-center items-center space-x-2">
                                <button
                                    onClick={() => handlePageChange(filters.page - 1)}
                                    disabled={filters.page === 1}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>

                                {[...Array(pagination.totalPages)].map((_, index) => (
                                    <button
                                        key={index + 1}
                                        onClick={() => handlePageChange(index + 1)}
                                        className={`px-4 py-2 rounded-lg ${filters.page === index + 1
                                                ? 'bg-primary-600 text-white'
                                                : 'border border-gray-300 hover:bg-gray-50'
                                            }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}

                                <button
                                    onClick={() => handlePageChange(filters.page + 1)}
                                    disabled={filters.page === pagination.totalPages}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg mb-4">No blogs found</p>
                        <p className="text-gray-400">Try adjusting your filters</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BlogList;
