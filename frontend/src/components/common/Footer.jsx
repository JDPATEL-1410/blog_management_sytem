import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark-900 text-gray-300">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">B</span>
                            </div>
                            <span className="text-2xl font-display font-bold text-white">
                                BlogHub
                            </span>
                        </div>
                        <p className="text-gray-400 mb-4 max-w-md">
                            A professional blog management system for creating, managing, and sharing your stories with the world.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="#"
                                className="text-gray-400 hover:text-primary-500 transition-colors"
                                aria-label="GitHub"
                            >
                                <FiGithub size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-primary-500 transition-colors"
                                aria-label="Twitter"
                            >
                                <FiTwitter size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-primary-500 transition-colors"
                                aria-label="LinkedIn"
                            >
                                <FiLinkedin size={20} />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-primary-500 transition-colors"
                                aria-label="Email"
                            >
                                <FiMail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-primary-500 transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/blogs" className="text-gray-400 hover:text-primary-500 transition-colors">
                                    Blogs
                                </Link>
                            </li>
                            <li>
                                <Link to="/signup" className="text-gray-400 hover:text-primary-500 transition-colors">
                                    Get Started
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Categories</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/blogs?category=Technology" className="text-gray-400 hover:text-primary-500 transition-colors">
                                    Technology
                                </Link>
                            </li>
                            <li>
                                <Link to="/blogs?category=Lifestyle" className="text-gray-400 hover:text-primary-500 transition-colors">
                                    Lifestyle
                                </Link>
                            </li>
                            <li>
                                <Link to="/blogs?category=Travel" className="text-gray-400 hover:text-primary-500 transition-colors">
                                    Travel
                                </Link>
                            </li>
                            <li>
                                <Link to="/blogs?category=Business" className="text-gray-400 hover:text-primary-500 transition-colors">
                                    Business
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-gray-400">
                        © {currentYear} BlogHub. All rights reserved. Built with ❤️ using React & Node.js
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
