import { Link } from 'react-router-dom';
import { FiArrowRight, FiFeather, FiLock, FiZap } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { blogAPI } from '../../services/api';
import BlogCard from '../../components/blog/BlogCard';
import Loader from '../../components/common/Loader';

const Home = () => {
    const [featuredBlogs, setFeaturedBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeaturedBlogs();
    }, []);

    const fetchFeaturedBlogs = async () => {
        try {
            const response = await blogAPI.getAll({ limit: 3, sort: 'latest' });
            if (response.data.success) {
                setFeaturedBlogs(response.data.blogs);
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-primary text-white py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 animate-fade-in">
                            Share Your Stories with the World
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-primary-100 animate-slide-up">
                            A professional platform for creating, managing, and publishing your blogs with ease
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-slide-up">
                            <Link to="/signup" className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 text-lg">
                                Get Started Free
                                <FiArrowRight className="inline ml-2" />
                            </Link>
                            <Link to="/blogs" className="btn btn-secondary border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                                Explore Blogs
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Why Choose BlogHub?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Everything you need to create and manage professional blogs
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-8 rounded-xl hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FiFeather className="text-primary-600" size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                Rich Text Editor
                            </h3>
                            <p className="text-gray-600">
                                Create beautiful content with our powerful rich text editor featuring formatting, images, and more
                            </p>
                        </div>

                        <div className="text-center p-8 rounded-xl hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FiLock className="text-primary-600" size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                Secure & Private
                            </h3>
                            <p className="text-gray-600">
                                Your data is protected with industry-standard security and authentication
                            </p>
                        </div>

                        <div className="text-center p-8 rounded-xl hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FiZap className="text-primary-600" size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                Fast & Responsive
                            </h3>
                            <p className="text-gray-600">
                                Lightning-fast performance with a beautiful, responsive design that works on all devices
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Blogs Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Latest Blogs
                        </h2>
                        <p className="text-xl text-gray-600">
                            Discover amazing stories from our community
                        </p>
                    </div>

                    {loading ? (
                        <Loader />
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {featuredBlogs.map((blog) => (
                                    <BlogCard key={blog._id} blog={blog} />
                                ))}
                            </div>

                            <div className="text-center mt-12">
                                <Link to="/blogs" className="btn btn-primary">
                                    View All Blogs
                                    <FiArrowRight className="inline ml-2" />
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-primary text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-display font-bold mb-6">
                        Ready to Start Blogging?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                        Join thousands of writers sharing their stories on BlogHub
                    </p>
                    <Link to="/signup" className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 text-lg">
                        Create Your Account
                        <FiArrowRight className="inline ml-2" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
