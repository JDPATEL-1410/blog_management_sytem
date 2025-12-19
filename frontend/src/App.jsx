import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/common/ProtectedRoute'

// Public Pages
import Home from './pages/public/Home'
import BlogList from './pages/public/BlogList'
import BlogDetail from './pages/public/BlogDetail'
import Signup from './pages/public/Signup'
import Signin from './pages/public/Signin'

// Protected Pages
import Dashboard from './pages/protected/Dashboard'
import CreateBlog from './pages/protected/CreateBlog'
import EditBlog from './pages/protected/EditBlog'
import BlogTablePage from './pages/protected/BlogTablePage'
import Profile from './pages/protected/Profile'

function App() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="blogs" element={<BlogList />} />
                <Route path="blogs/:id" element={<BlogDetail />} />
                <Route path="signup" element={<Signup />} />
                <Route path="signin" element={<Signin />} />
            </Route>

            {/* Protected Routes */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Dashboard />} />
                <Route path="create" element={<CreateBlog />} />
                <Route path="edit/:id" element={<EditBlog />} />
                <Route path="blogs" element={<BlogTablePage />} />
                <Route path="profile" element={<Profile />} />
            </Route>
        </Routes>
    )
}

export default App
