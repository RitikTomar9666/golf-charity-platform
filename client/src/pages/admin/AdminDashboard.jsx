import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { api } from "../../services/api";
import {
  LayoutDashboard,
  Users,
  Trophy,
  Heart,
  Medal,
  LogOut,
  Menu,
  X,
  TrendingUp,
} from "lucide-react";
import AdminUsers from "./AdminUsers";
import AdminDraws from "./AdminDraws";
import AdminCharities from "./AdminCharities";
import AdminWinners from "./AdminWinners";

function Analytics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/api/admin/analytics").then(setStats);
  }, []);

  const cards = stats
    ? [
        {
          label: "Total Users",
          value: stats.totalUsers,
          color: "text-blue-400",
          bg: "bg-blue-400/10",
        },
        {
          label: "Active Subscribers",
          value: stats.activeSubscribers,
          color: "text-green-400",
          bg: "bg-green-400/10",
        },
        {
          label: "Total Draws",
          value: stats.totalDraws,
          color: "text-purple-400",
          bg: "bg-purple-400/10",
        },
        {
          label: "Total Winners",
          value: stats.totalWinners,
          color: "text-yellow-400",
          bg: "bg-yellow-400/10",
        },
        {
          label: "Total Prizes Paid",
          value: `£${(stats.totalPaid || 0).toFixed(2)}`,
          color: "text-pink-400",
          bg: "bg-pink-400/10",
        },
      ]
    : [];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Analytics Overview</h2>
      {!stats ? (
        <div className="text-gray-400 animate-pulse">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <div
              key={i}
              className="bg-[#1c2b3a] rounded-2xl p-6 border border-gray-700/50"
            >
              <div
                className={`w-10 h-10 ${c.bg} ${c.color} rounded-xl flex items-center justify-center mb-4`}
              >
                <TrendingUp size={20} />
              </div>
              <div className="text-gray-400 text-sm">{c.label}</div>
              <div className={`text-3xl font-bold mt-1 ${c.color}`}>
                {c.value}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const navItems = [
  {
    path: "/admin",
    label: "Dashboard",
    icon: <LayoutDashboard size={18} />,
    end: true,
  },
  { path: "/admin/users", label: "Users", icon: <Users size={18} /> },
  { path: "/admin/draws", label: "Draws", icon: <Trophy size={18} /> },
  { path: "/admin/charities", label: "Charities", icon: <Heart size={18} /> },
  { path: "/admin/winners", label: "Winners", icon: <Medal size={18} /> },
];

export default function AdminDashboard() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#0f1923] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#1c2b3a] border-r border-gray-700 transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:inset-auto`}
      >
        <div className="p-6 border-b border-gray-700">
          <div className="text-xl font-bold text-white">
            ⛳ Golf<span className="text-[#1a7a4a]">Give</span>
          </div>
          <div className="text-xs text-[#c9a84c] font-semibold mt-1">
            Admin Panel
          </div>
        </div>
        <nav className="p-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${
                  location.pathname === item.path
                    ? "bg-[#1a7a4a] text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                }`}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-6 left-4 right-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-900/20 transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#1c2b3a] border-b border-gray-700 px-6 py-4 flex items-center gap-4">
          <button
            className="lg:hidden text-gray-400"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>
          <h1 className="text-white font-semibold">Admin Panel</h1>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route index element={<Analytics />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="draws" element={<AdminDraws />} />
            <Route path="charities" element={<AdminCharities />} />
            <Route path="winners" element={<AdminWinners />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
