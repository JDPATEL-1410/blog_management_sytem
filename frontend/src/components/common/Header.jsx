import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiGrid } from 'react-icons/fi';
import { useState } from 'react';

const Header = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/');
        setMobileMenuOpen(false);
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">B</span>
                        </div>
                        <span className="text-2xl font-display font-bold text-gradient">
                            BlogHub
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                        >
                            Home
                        </Link>
                        <Link
                            to="/blogs"
                            className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                        >
                            Blogs
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 font-medium transition-colors"
                                >
                                    <FiGrid />
                                    <span>Dashboard</span>
                                </Link>
                                <div className="flex items-center space-x-4">
                                    <Link
                                        to="/dashboard/profile"
                                        className="flex items-center space-x-2 text-gray-700 hover:text-primary-600"
                                    >
                                        <FiUser />
                                        <span className="font-medium">{user?.name}</span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center space-x-1 text-red-600 hover:text-red-700 font-medium"
                                    >
                                        <FiLogOut />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/signin"
                                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/signup"
                                    className="btn btn-primary"
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-gray-700 hover:text-primary-600"
                    >
                        {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 animate-slide-down">
                        <div className="flex flex-col space-y-4">
                            <Link
                                to="/"
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-gray-700 hover:text-primary-600 font-medium"
                            >
                                Home
                            </Link>
                            <Link
                                to="/blogs"
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-gray-700 hover:text-primary-600 font-medium"
                            >
                                Blogs
                            </Link>

                            {isAuthenticated ? (
                                <>
                                    <Link
                                        to="/dashboard"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-gray-700 hover:text-primary-600 font-medium"
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        to="/dashboard/profile"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-gray-700 hover:text-primary-600 font-medium"
                                    >
                                        Profile ({user?.name})
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="text-left text-red-600 hover:text-red-700 font-medium"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/signin"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-gray-700 hover:text-primary-600 font-medium"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/signup"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="btn btn-primary inline-block text-center"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
