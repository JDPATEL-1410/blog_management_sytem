import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import BlogForm from '../../components/blog/BlogForm';
import { toast } from 'react-toastify';

const CreateBlog = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (formData) => {
        setLoading(true);
        try {
            const response = await blogAPI.create(formData);
            if (response.data.success) {
                toast.success('Blog created successfully!');
                navigate('/dashboard/blogs');
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to create blog';
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
                    Create New Blog
                </h1>
                <p className="text-gray-600">Share your story with the world</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8">
                <BlogForm onSubmit={handleSubmit} isLoading={loading} />
            </div>
        </div>
    );
};

export default CreateBlog;
