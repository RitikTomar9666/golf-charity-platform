import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { Users, Shield } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/admin/users").then((data) => {
      setUsers(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  }, []);

  const makeAdmin = async (id) => {
    const data = await api.put(`/api/admin/users/${id}`, { role: "admin" });
    if (data.error) return toast.error(data.error);
    toast.success("User promoted to admin!");
    setUsers(users.map((u) => (u.id === id ? { ...u, role: "admin" } : u)));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Users Management</h2>
      {loading ? (
        <div className="text-gray-400 animate-pulse">Loading users...</div>
      ) : (
        <div className="bg-[#1c2b3a] rounded-2xl border border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#0f1923] text-gray-400 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Email</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Plan</th>
                  <th className="px-6 py-4 text-left">Role</th>
                  <th className="px-6 py-4 text-left">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700/50">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-700/20 transition">
                    <td className="px-6 py-4 text-white text-sm">
                      {u.full_name || "—"}
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {u.email}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${
                          u.subscription_status === "active"
                            ? "bg-green-400/10 text-green-400"
                            : u.subscription_status === "lapsed"
                              ? "bg-yellow-400/10 text-yellow-400"
                              : "bg-red-400/10 text-red-400"
                        }`}
                      >
                        {u.subscription_status || "inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm capitalize">
                      {u.subscription_plan || "—"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${u.role === "admin" ? "bg-purple-400/10 text-purple-400" : "bg-gray-400/10 text-gray-400"}`}
                      >
                        {u.role || "subscriber"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {u.role !== "admin" && (
                        <button
                          onClick={() => makeAdmin(u.id)}
                          className="flex items-center gap-1 text-xs bg-purple-500/10 text-purple-400 border border-purple-500/30 px-3 py-1 rounded-lg hover:bg-purple-500/20 transition"
                        >
                          <Shield size={12} /> Make Admin
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
