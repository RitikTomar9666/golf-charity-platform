import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useAuthStore } from "../store/authStore";
import { api } from "../services/api";
import { Heart, Search, Star, Check } from "lucide-react";
import toast from "react-hot-toast";

export default function Charities() {
  const { user, profile } = useAuthStore();
  const navigate = useNavigate();
  const [charities, setCharities] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selecting, setSelecting] = useState(null);
  const [contribution, setContribution] = useState(10);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/charities`)
      .then((r) => r.json())
      .then((data) => {
        setCharities(Array.isArray(data) ? data : []);
        setFiltered(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      charities.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description?.toLowerCase().includes(q),
      ),
    );
  }, [search, charities]);

  const handleSelect = async (charityId) => {
    if (!user) {
      toast.error("Please login first!");
      return navigate("/login");
    }
    const data = await api.post("/api/charities/select", {
      charity_id: charityId,
      contribution_percent: contribution,
    });
    if (data.error) return toast.error(data.error);
    toast.success("Charity selected successfully!");
  };

  return (
    <div className="min-h-screen bg-[#0f1923]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/30 text-pink-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart size={14} /> Supporting {charities.length} Charities
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Choose Your <span className="text-[#1a7a4a]">Cause</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A portion of every subscription goes directly to your chosen
            charity. Make your golf count.
          </p>
        </div>

        {/* Contribution Slider */}
        {user && (
          <div className="bg-[#1c2b3a] rounded-2xl p-6 border border-gray-700/50 mb-8 max-w-xl mx-auto">
            <h3 className="text-white font-semibold mb-3">
              Your Contribution Percentage
            </h3>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="10"
                max="50"
                value={contribution}
                onChange={(e) => setContribution(Number(e.target.value))}
                className="flex-1 accent-[#1a7a4a]"
              />
              <span className="text-2xl font-bold text-[#1a7a4a] w-16 text-right">
                {contribution}%
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Minimum 10% · Adjust to give more
            </p>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-8 max-w-md mx-auto">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search charities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1c2b3a] border border-gray-600 text-white rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-[#1a7a4a] placeholder-gray-500"
          />
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-gray-400 animate-pulse">
            Loading charities...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => (
              <div
                key={c.id}
                className={`bg-[#1c2b3a] rounded-2xl overflow-hidden border transition-all duration-300 hover:border-[#1a7a4a]/50
                ${profile?.selected_charity_id === c.id ? "border-[#1a7a4a]" : "border-gray-700/50"}`}
              >
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={c.image_url}
                    alt={c.name}
                    className="w-full h-full object-cover opacity-80"
                  />
                  {c.is_featured && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-[#c9a84c] text-black px-3 py-1 rounded-full text-xs font-bold">
                      <Star size={10} /> Featured
                    </div>
                  )}
                  {profile?.selected_charity_id === c.id && (
                    <div className="absolute top-3 right-3 w-8 h-8 bg-[#1a7a4a] rounded-full flex items-center justify-center">
                      <Check size={16} className="text-white" />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-white font-bold text-lg mb-2">
                    {c.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                    {c.description}
                  </p>
                  <button
                    onClick={() => handleSelect(c.id)}
                    className={`w-full py-2 rounded-xl text-sm font-semibold transition-all duration-200
                      ${
                        profile?.selected_charity_id === c.id
                          ? "bg-[#1a7a4a] text-white cursor-default"
                          : "border border-[#1a7a4a] text-[#1a7a4a] hover:bg-[#1a7a4a] hover:text-white"
                      }`}
                  >
                    {profile?.selected_charity_id === c.id
                      ? "✓ Selected"
                      : "Select Charity"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
