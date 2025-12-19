import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Loader = () => (
    <div className="flex items-center justify-center min-h-screen">
        <div className="loader"></div>
    </div>
);

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <Loader />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/signin" replace />;
    }

    return children;
};

export default ProtectedRoute;
