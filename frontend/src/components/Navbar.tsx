import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Bug,
  Home,
  Plus,
  Users,
  LogOut,
  User,
  Moon,
  Sun,
  Search,
} from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    }
  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-lg border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-2 rounded-lg">
              <Bug className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              BugFlow Tracker
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            <NavLink path="/dashboard" Icon={Home} label="Dashboard" isActive={isActive} />
            <NavLink path="/bugs" Icon={Bug} label="All Bugs" isActive={isActive} />
            <NavLink path="/bugs/new" Icon={Plus} label="New Bug" isActive={isActive} />
            <NavLink path="/bugs/my-bugs" Icon={Bug} label="My Bugs" isActive={isActive} />
            <NavLink path="/bugs/search" Icon={Search} label="Search Bugs" isActive={isActive} />

  

            {isAdmin && (
              <>
                <NavLink path="/admin" Icon={Users} label="Admin" isActive={isActive} />
                <NavLink path="/admin/add-user" Icon={Plus} label="Add User" isActive={isActive} />
              </>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              {darkMode ? (
                <Sun className="h-5 w-5 text-yellow-400" />
              ) : (
                <Moon className="h-5 w-5 text-gray-800" />
              )}
            </button>

            {/* User Info */}
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full p-2">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="px-2 pt-2 pb-3 space-y-1">
          <MobileLink path="/dashboard" Icon={Home} label="Dashboard" isActive={isActive} />
          <MobileLink path="/bugs" Icon={Bug} label="All Bugs" isActive={isActive} />
          <MobileLink path="/bugs/new" Icon={Plus} label="New Bug" isActive={isActive} />
          {isAdmin && (
            <>
              <MobileLink path="/admin" Icon={Users} label="Admin" isActive={isActive} />
              <MobileLink path="/admin/add-user" Icon={Plus} label="Add User" isActive={isActive} />
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

// Desktop NavLink
function NavLink({ path, Icon, label, isActive }: any) {
  const active = isActive(path);
  return (
    <Link
      to={path}
      className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${active
          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700'
        }`}
    >
      <Icon className="h-4 w-4 mr-2" />
      {label}
    </Link>
  );
}

// Mobile NavLink
function MobileLink({ path, Icon, label, isActive }: any) {
  const active = isActive(path);
  return (
    <Link
      to={path}
      className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${active
          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700'
        }`}
    >
      <Icon className="h-5 w-5 mr-3" />
      {label}
    </Link>
  );
}
