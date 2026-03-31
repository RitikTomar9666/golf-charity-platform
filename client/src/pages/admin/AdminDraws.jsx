import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { Trophy, Play, Zap, Eye } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminDraws() {
  const [draws, setDraws] = useState([]);
  const [simulation, setSimulation] = useState(null);
  const [drawType, setDrawType] = useState("random");
  const [loading, setLoading] = useState(false);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    api.get("/api/draws/admin/all").then((data) => {
      setDraws(Array.isArray(data) ? data : []);
    });
  }, []);

  const handleSimulate = async () => {
    setLoading(true);
    const data = await api.post("/api/draws/admin/simulate", {
      draw_type: drawType,
    });
    setLoading(false);
    if (data.error) return toast.error(data.error);
    setSimulation(data);
    toast.success("Simulation complete!");
  };

  const handlePublish = async () => {
    setPublishing(true);
    const data = await api.post("/api/draws/admin/publish", {
      draw_type: drawType,
      draw_date: new Date().toISOString().split("T")[0],
    });
    setPublishing(false);
    if (data.error) return toast.error(data.error);
    toast.success("Draw published successfully!");
    setSimulation(null);
    api
      .get("/api/draws/admin/all")
      .then((d) => setDraws(Array.isArray(d) ? d : []));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Draw Management</h2>

      {/* Draw Control */}
      <div className="bg-[#1c2b3a] rounded-2xl p-6 border border-gray-700/50 mb-8">
        <h3 className="text-white font-semibold mb-4">Run New Draw</h3>
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex gap-3">
            {["random", "algorithmic"].map((type) => (
              <button
                key={type}
                onClick={() => setDrawType(type)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition
                  ${drawType === type ? "bg-[#1a7a4a] text-white" : "border border-gray-600 text-gray-400 hover:text-white"}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleSimulate}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/30 px-5 py-2 rounded-xl text-sm font-semibold hover:bg-blue-500/20 transition disabled:opacity-50"
          >
            <Eye size={16} /> {loading ? "Simulating..." : "Simulate Draw"}
          </button>
          {simulation && (
            <button
              onClick={handlePublish}
              disabled={publishing}
              className="flex items-center gap-2 bg-[#1a7a4a] text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-[#15623c] transition disabled:opacity-50"
            >
              <Play size={16} /> {publishing ? "Publishing..." : "Publish Draw"}
            </button>
          )}
        </div>

        {/* Simulation Result */}
        {simulation && (
          <div className="mt-6 bg-[#0f1923] rounded-xl p-5 border border-gray-700">
            <h4 className="text-white font-semibold mb-4">Simulation Result</h4>
            <div className="flex gap-3 mb-4 flex-wrap">
              {simulation.drawNumbers?.map((n, i) => (
                <div
                  key={i}
                  className="w-12 h-12 bg-[#1a7a4a] rounded-full flex items-center justify-center text-white font-bold text-lg"
                >
                  {n}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-[#1c2b3a] rounded-xl p-3">
                <div className="text-gray-400">Total Entries</div>
                <div className="text-white font-bold text-lg">
                  {simulation.totalEntries}
                </div>
              </div>
              <div className="bg-[#1c2b3a] rounded-xl p-3">
                <div className="text-gray-400">Winners</div>
                <div className="text-white font-bold text-lg">
                  {simulation.winners?.length || 0}
                </div>
              </div>
              <div className="bg-[#1c2b3a] rounded-xl p-3">
                <div className="text-gray-400">Prize Pool</div>
                <div className="text-white font-bold text-lg">
                  £{simulation.poolData?.totalPool?.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Past Draws */}
      <h3 className="text-white font-semibold mb-4">Past Draws</h3>
      {draws.length === 0 ? (
        <div className="text-center py-10 text-gray-500">No draws yet</div>
      ) : (
        <div className="flex flex-col gap-4">
          {draws.map((draw) => (
            <div
              key={draw.id}
              className="bg-[#1c2b3a] rounded-2xl p-5 border border-gray-700/50 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="text-white font-semibold">
                  {new Date(draw.draw_date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
                <div className="text-gray-400 text-sm capitalize">
                  {draw.draw_type} draw
                </div>
              </div>
              <div className="flex gap-2">
                {draw.draw_numbers?.map((n, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 bg-[#1a7a4a]/20 text-[#1a7a4a] rounded-full flex items-center justify-center text-sm font-bold"
                  >
                    {n}
                  </div>
                ))}
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold
                ${draw.status === "published" ? "bg-green-400/10 text-green-400" : "bg-yellow-400/10 text-yellow-400"}`}
              >
                {draw.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
