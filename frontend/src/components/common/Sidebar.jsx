import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    FiGrid,
    FiFileText,
    FiPlusCircle,
    FiList,
    FiUser,
    FiLogOut,
    FiHome,
} from 'react-icons/fi';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const menuItems = [
        { path: '/dashboard', icon: FiGrid, label: 'Dashboard' },
        { path: '/dashboard/create', icon: FiPlusCircle, label: 'Create Blog' },
        { path: '/dashboard/blogs', icon: FiList, label: 'My Blogs' },
        { path: '/dashboard/profile', icon: FiUser, label: 'Profile' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <aside className="w-64 bg-white shadow-lg min-h-screen">
            <div className="p-6">
                {/* User Info */}
                <div className="mb-8">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900">{user?.name}</h3>
                            <p className="text-sm text-gray-500">{user?.email}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive(item.path)
                                    ? 'bg-gradient-primary text-white shadow-lg'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}

                    <div className="pt-4 border-t border-gray-200">
                        <Link
                            to="/"
                            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200"
                        >
                            <FiHome size={20} />
                            <span className="font-medium">Back to Home</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all duration-200"
                        >
                            <FiLogOut size={20} />
                            <span className="font-medium">Logout</span>
                        </button>
                    </div>
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;
