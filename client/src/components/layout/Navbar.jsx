import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, profile, logout } = useAuthStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f1923]/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">⛳</span>
            <span className="text-xl font-bold text-white">
              Golf<span className="text-[#1a7a4a]">Give</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-300 hover:text-white transition text-sm font-medium"
            >
              Home
            </Link>
            <Link
              to="/charities"
              className="text-gray-300 hover:text-white transition text-sm font-medium"
            >
              Charities
            </Link>
            <Link
              to="/draws"
              className="text-gray-300 hover:text-white transition text-sm font-medium"
            >
              Draws
            </Link>
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-gray-300 hover:text-white transition text-sm font-medium"
                >
                  Dashboard
                </Link>
                {profile?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="text-[#c9a84c] hover:text-yellow-300 transition text-sm font-medium"
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-red-600/20 text-red-400 border border-red-600/30 px-4 py-2 rounded-lg text-sm hover:bg-red-600/30 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-white transition text-sm font-medium"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-[#1a7a4a] hover:bg-[#15623c] text-white px-5 py-2 rounded-lg text-sm font-semibold transition"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1c2b3a] border-t border-gray-700 px-4 py-4 flex flex-col gap-4">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-gray-300 hover:text-white text-sm"
          >
            Home
          </Link>
          <Link
            to="/charities"
            onClick={() => setMenuOpen(false)}
            className="text-gray-300 hover:text-white text-sm"
          >
            Charities
          </Link>
          <Link
            to="/draws"
            onClick={() => setMenuOpen(false)}
            className="text-gray-300 hover:text-white text-sm"
          >
            Draws
          </Link>
          {user ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-white text-sm"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="text-red-400 text-sm text-left"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-white text-sm"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="bg-[#1a7a4a] text-white px-4 py-2 rounded-lg text-sm font-semibold text-center"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
