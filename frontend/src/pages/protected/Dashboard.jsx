import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { FiFileText, FiEye, FiEdit, FiPlusCircle } from 'react-icons/fi';
import Loader from '../../components/common/Loader';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalBlogs: 0,
        publishedBlogs: 0,
        draftBlogs: 0,
        totalViews: 0,
    });
    const [recentBlogs, setRecentBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await blogAPI.getMyBlogs({ limit: 5 });
            if (response.data.success) {
                const blogs = response.data.blogs;
                setRecentBlogs(blogs);

                // Calculate stats
                const totalBlogs = response.data.total;
                const publishedBlogs = blogs.filter((b) => b.status === 'published').length;
                const draftBlogs = blogs.filter((b) => b.status === 'draft').length;
                const totalViews = blogs.reduce((sum, b) => sum + (b.views || 0), 0);

                setStats({ totalBlogs, publishedBlogs, draftBlogs, totalViews });
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            title: 'Total Blogs',
            value: stats.totalBlogs,
            icon: FiFileText,
            color: 'bg-blue-500',
        },
        {
            title: 'Published',
            value: stats.publishedBlogs,
            icon: FiEdit,
            color: 'bg-green-500',
        },
        {
            title: 'Drafts',
            value: stats.draftBlogs,
            icon: FiFileText,
            color: 'bg-yellow-500',
        },
        {
            title: 'Total Views',
            value: stats.totalViews,
            icon: FiEye,
            color: 'bg-purple-500',
        },
    ];

    if (loading) {
        return <Loader fullScreen />;
    }

    return (
        <div>
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
                    Welcome back, {user?.name}!
                </h1>
                <p className="text-gray-600">Here's what's happening with your blogs</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                            <div className={`${stat.color} p-3 rounded-lg`}>
                                <stat.icon className="text-white" size={24} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                        to="/dashboard/create"
                        className="flex items-center space-x-3 p-4 border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
                    >
                        <FiPlusCircle className="text-primary-600" size={24} />
                        <span className="font-medium text-primary-600">Create New Blog</span>
                    </Link>
                    <Link
                        to="/dashboard/blogs"
                        className="flex items-center space-x-3 p-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <FiFileText className="text-gray-600" size={24} />
                        <span className="font-medium text-gray-600">View All Blogs</span>
                    </Link>
                    <Link
                        to="/dashboard/profile"
                        className="flex items-center space-x-3 p-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <FiEdit className="text-gray-600" size={24} />
                        <span className="font-medium text-gray-600">Edit Profile</span>
                    </Link>
                </div>
            </div>

            {/* Recent Blogs */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">Recent Blogs</h2>
                    <Link
                        to="/dashboard/blogs"
                        className="text-primary-600 hover:text-primary-700 font-medium"
                    >
                        View All →
                    </Link>
                </div>

                {recentBlogs.length > 0 ? (
                    <div className="space-y-4">
                        {recentBlogs.map((blog) => (
                            <div
                                key={blog._id}
                                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
                            >
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900 mb-1">{blog.title}</h3>
                                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                                        <span className={`px-2 py-1 rounded ${blog.status === 'published'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {blog.status}
                                        </span>
                                        <span>{blog.category}</span>
                                        <span>{blog.views || 0} views</span>
                                    </div>
                                </div>
                                <Link
                                    to={`/dashboard/edit/${blog._id}`}
                                    className="text-primary-600 hover:text-primary-700"
                                >
                                    <FiEdit size={20} />
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500 mb-4">You haven't created any blogs yet</p>
                        <Link to="/dashboard/create" className="btn btn-primary">
                            Create Your First Blog
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
