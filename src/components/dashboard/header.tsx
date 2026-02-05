import { Link } from "react-router-dom";
import { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { FiChevronDown, FiLogOut, FiUser } from "react-icons/fi";
import Logout from "../logout";
import useGlobalContext from "../../hooks/globalContext";

export default function Header() {
  const { state, setShowMenu } = useGlobalContext();
  const [showLogout, setShowLogout] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-neutral-200 h-20">
      <div className="flex justify-between items-center px-4 md:px-8 h-full">
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          onClick={() => setShowMenu(true)}
        >
          <CiMenuBurger className="text-2xl text-neutral-600" />
        </button>

        {/* Logo - Hidden on Mobile */}
        <h1 className="hidden md:block text-2xl font-bold text-blue-600">
          <Link to="/">JobTracker</Link>
        </h1>

        {/* Center Title */}
        <h2 className="hidden md:block absolute left-1/2 transform -translate-x-1/2 text-lg font-semibold text-neutral-700">
          Dashboard
        </h2>

        {/* User Menu */}
        <div className="relative ml-auto">
          <button
            onClick={() => setShowLogout((prev) => !prev)}
            className="flex items-center gap-3 px-4 py-2 hover:bg-neutral-100 rounded-lg transition-colors group"
          >
            {/* Avatar */}
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
              {state.user?.name.charAt(0).toUpperCase()}
            </div>
            
            {/* User Name */}
            <span className="hidden sm:inline text-sm font-medium text-neutral-700 max-w-[120px] truncate">
              {state.user?.name}
            </span>
            
            {/* Chevron */}
            <FiChevronDown className={`w-4 h-4 text-neutral-400 transition-transform ${showLogout ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {showLogout && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-neutral-200 overflow-hidden animate-in fade-in slide-in-up">
              <div className="p-3 border-b border-neutral-100">
                <p className="text-sm font-medium text-neutral-900">
                  {state.user?.name}
                </p>
                <p className="text-xs text-neutral-500">Job Seeker</p>
              </div>
              
              <Link 
                to="/dashboard/profile"
                className="flex items-center gap-3 px-4 py-3 text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                <FiUser size={16} />
                <span className="text-sm">Profile Settings</span>
              </Link>
              
              <Logout />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
