import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { Medal, Check, X } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminWinners() {
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWinners = () => {
    api.get("/api/winners/admin/all").then((data) => {
      setWinners(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchWinners();
  }, []);

  const handleVerify = async (id, verified) => {
    const data = await api.put(`/api/winners/admin/${id}`, {
      admin_verified: verified,
      payment_status: verified ? "paid" : "pending",
    });
    if (data.error) return toast.error(data.error);
    toast.success(
      verified ? "Winner verified & marked paid!" : "Verification rejected",
    );
    fetchWinners();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Winners Management</h2>
      {loading ? (
        <div className="text-gray-400 animate-pulse">Loading winners...</div>
      ) : winners.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <Medal size={48} className="mx-auto mb-4 opacity-30" />
          <p>No winners yet</p>
        </div>
      ) : (
        <div className="bg-[#1c2b3a] rounded-2xl border border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#0f1923] text-gray-400 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4 text-left">Winner</th>
                  <th className="px-6 py-4 text-left">Draw Date</th>
                  <th className="px-6 py-4 text-left">Match</th>
                  <th className="px-6 py-4 text-left">Prize</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700/50">
                {winners.map((w) => (
                  <tr key={w.id} className="hover:bg-gray-700/20 transition">
                    <td className="px-6 py-4">
                      <div className="text-white text-sm font-medium">
                        {w.profiles?.full_name || "—"}
                      </div>
                      <div className="text-gray-400 text-xs">
                        {w.profiles?.email}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {w.draws?.draw_date
                        ? new Date(w.draws.draw_date).toLocaleDateString(
                            "en-GB",
                          )
                        : "—"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-bold
                        ${
                          w.match_type === "5-match"
                            ? "bg-yellow-400/10 text-yellow-400"
                            : w.match_type === "4-match"
                              ? "bg-blue-400/10 text-blue-400"
                              : "bg-green-400/10 text-green-400"
                        }`}
                      >
                        {w.match_type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-white font-semibold">
                      £{Number(w.prize_amount || 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${
                          w.payment_status === "paid"
                            ? "bg-green-400/10 text-green-400"
                            : "bg-yellow-400/10 text-yellow-400"
                        }`}
                      >
                        {w.payment_status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {!w.admin_verified ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleVerify(w.id, true)}
                            className="w-8 h-8 bg-green-500/10 text-green-400 rounded-lg flex items-center justify-center hover:bg-green-500/20 transition"
                          >
                            <Check size={14} />
                          </button>
                          <button
                            onClick={() => handleVerify(w.id, false)}
                            className="w-8 h-8 bg-red-500/10 text-red-400 rounded-lg flex items-center justify-center hover:bg-red-500/20 transition"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-green-400 text-xs">
                          ✓ Verified
                        </span>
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
