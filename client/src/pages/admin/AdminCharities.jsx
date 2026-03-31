import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { Heart, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminCharities() {
  const [charities, setCharities] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    image_url: "",
    is_featured: false,
  });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchCharities = () => {
    fetch("http://localhost:5000/api/charities")
      .then((r) => r.json())
      .then((data) => setCharities(Array.isArray(data) ? data : []));
  };

  useEffect(() => {
    fetchCharities();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = await api.post("/api/charities/admin", form);
    setLoading(false);
    if (data.error) return toast.error(data.error);
    toast.success("Charity added!");
    setForm({ name: "", description: "", image_url: "", is_featured: false });
    setShowForm(false);
    fetchCharities();
  };

  const handleDelete = async (id) => {
    const data = await api.delete(`/api/charities/admin/${id}`);
    if (data.error) return toast.error(data.error);
    toast.success("Charity removed!");
    fetchCharities();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Charities Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-[#1a7a4a] text-white px-4 py-2 rounded-xl text-sm font-semibold"
        >
          <Plus size={16} /> Add Charity
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-[#1c2b3a] rounded-2xl p-6 border border-gray-700 mb-6"
        >
          <h3 className="text-white font-semibold mb-4">New Charity</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              placeholder="Charity Name"
              value={form.name}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-[#0f1923] border border-gray-600 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1a7a4a]"
            />
            <input
              placeholder="Image URL"
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              className="bg-[#0f1923] border border-gray-600 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1a7a4a]"
            />
          </div>
          <textarea
            placeholder="Description"
            value={form.description}
            rows={3}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full bg-[#0f1923] border border-gray-600 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1a7a4a] mb-4"
          />
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-gray-300 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) =>
                  setForm({ ...form, is_featured: e.target.checked })
                }
                className="accent-[#1a7a4a]"
              />
              Featured charity
            </label>
            <button
              type="submit"
              disabled={loading}
              className="bg-[#1a7a4a] text-white px-5 py-2 rounded-xl text-sm font-semibold disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Charity"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {charities.map((c) => (
          <div
            key={c.id}
            className="bg-[#1c2b3a] rounded-2xl overflow-hidden border border-gray-700/50"
          >
            {c.image_url && (
              <img
                src={c.image_url}
                alt={c.name}
                className="w-full h-32 object-cover opacity-80"
              />
            )}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-white font-semibold text-sm">{c.name}</h3>
                  {c.is_featured && (
                    <span className="text-xs text-[#c9a84c]">★ Featured</span>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <p className="text-gray-400 text-xs mt-2 line-clamp-2">
                {c.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
