import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogAPI } from '../../services/api';
import BlogForm from '../../components/blog/BlogForm';
import Loader from '../../components/common/Loader';
import { toast } from 'react-toastify';

const EditBlog = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchBlog();
    }, [id]);

    const fetchBlog = async () => {
        try {
            const response = await blogAPI.getById(id);
            if (response.data.success) {
                setBlog(response.data.blog);
            }
        } catch (error) {
            toast.error('Failed to fetch blog');
            navigate('/dashboard/blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (formData) => {
        setSubmitting(true);
        try {
            const response = await blogAPI.update(id, formData);
            if (response.data.success) {
                toast.success('Blog updated successfully!');
                navigate('/dashboard/blogs');
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to update blog';
            toast.error(message);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <Loader fullScreen />;
    }

    if (!blog) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">Blog not found</p>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
                    Edit Blog
                </h1>
                <p className="text-gray-600">Update your blog content</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8">
                <BlogForm initialData={blog} onSubmit={handleSubmit} isLoading={submitting} />
            </div>
        </div>
    );
};

export default EditBlog;
