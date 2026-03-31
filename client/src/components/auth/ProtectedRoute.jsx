import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, profile, loading } = useAuthStore();

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f1923]">
        <div className="text-[#1a7a4a] text-xl animate-pulse">Loading...</div>
      </div>
    );

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && profile?.role !== "admin")
    return <Navigate to="/dashboard" replace />;

  return children;
}
