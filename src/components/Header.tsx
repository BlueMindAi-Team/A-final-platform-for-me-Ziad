import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, GraduationCap, LayoutDashboard, Users as TeachersIcon, BookUser } from 'lucide-react';

const Header: React.FC = () => {
  const { isAdminAuthenticated, isParentAuthenticated, logoutAdmin, logoutParent } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (isAdminAuthenticated) {
      logoutAdmin();
    } else if (isParentAuthenticated) {
      logoutParent();
    }
    navigate('/');
  };

  const isHomePage = location.pathname === '/';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">Edora</span>
          </Link>

          <nav className="flex items-center space-x-6">
            {isHomePage && (
              <div className="hidden md:flex items-center space-x-8">
                <a href="#features" className="text-gray-600 hover:text-blue-600 transition">الميزات</a>
                <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition">كيف يعمل</a>
                <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition">الشهادات</a>
              </div>
            )}

            {!isAdminAuthenticated && !isParentAuthenticated && (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-blue-600 transition font-medium hidden sm:inline-flex">
                  تسجيل دخول المسؤول
                </Link>
                <Link
                  to="/parents"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  بوابة أولياء الأمور
                </Link>
              </div>
            )}

            {isAdminAuthenticated && (
              <div className="flex items-center space-x-4">
                <Link
                  to="/admin"
                  className="text-gray-600 hover:text-blue-600 transition font-medium inline-flex items-center"
                >
                  <LayoutDashboard className="h-4 w-4 mr-2" />
                  لوحة التحكم
                </Link>
                <Link
                  to="/teachers"
                  className="text-gray-600 hover:text-blue-600 transition font-medium inline-flex items-center"
                >
                  <TeachersIcon className="h-4 w-4 mr-2" />
                  المعلمون
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  تسجيل الخروج
                </button>
              </div>
            )}

            {isParentAuthenticated && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-2" />
                تسجيل الخروج
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
