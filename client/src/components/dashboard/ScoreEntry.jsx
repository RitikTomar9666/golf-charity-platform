import { useState } from "react";
import { useScores } from "../../hooks/useScores";
import { Target, Plus, Pencil, Trash2, X, Check } from "lucide-react";

export default function ScoreEntry() {
  const { scores, loading, addScore, updateScore, deleteScore } = useScores();
  const [form, setForm] = useState({ score: "", played_date: "" });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [adding, setAdding] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    setAdding(true);
    const ok = await addScore(form.score, form.played_date);
    setAdding(false);
    if (ok) {
      setForm({ score: "", played_date: "" });
      setShowForm(false);
    }
  };

  const handleEdit = (s) => {
    setEditId(s.id);
    setEditForm({ score: s.score, played_date: s.played_date });
  };

  const handleUpdate = async (id) => {
    const ok = await updateScore(id, editForm.score, editForm.played_date);
    if (ok) setEditId(null);
  };

  const scoreColor = (s) => {
    if (s >= 36) return "text-green-400";
    if (s >= 25) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="bg-[#1c2b3a] rounded-2xl p-6 border border-gray-700/50">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1a7a4a]/20 rounded-xl flex items-center justify-center">
            <Target size={20} className="text-[#1a7a4a]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">My Scores</h2>
            <p className="text-xs text-gray-400">
              {scores.length}/5 scores entered
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-[#1a7a4a] hover:bg-[#15623c] text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
        >
          <Plus size={16} /> Add Score
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Draw eligibility</span>
          <span>{scores.length}/5 required</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className="bg-[#1a7a4a] h-2 rounded-full transition-all duration-500"
            style={{ width: `${(scores.length / 5) * 100}%` }}
          />
        </div>
        {scores.length < 5 && (
          <p className="text-xs text-yellow-400 mt-2">
            ⚠️ Enter {5 - scores.length} more score
            {5 - scores.length > 1 ? "s" : ""} to qualify for draws
          </p>
        )}
        {scores.length === 5 && (
          <p className="text-xs text-green-400 mt-2">
            ✅ Fully qualified for this month's draw!
          </p>
        )}
      </div>

      {/* Add Score Form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-[#0f1923] rounded-xl p-4 mb-6 border border-gray-600"
        >
          <h3 className="text-sm font-semibold text-white mb-3">
            New Score Entry
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">
                Stableford Score (1-45)
              </label>
              <input
                type="number"
                min="1"
                max="45"
                placeholder="e.g. 32"
                value={form.score}
                onChange={(e) => setForm({ ...form, score: e.target.value })}
                required
                className="w-full bg-[#1c2b3a] border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1a7a4a]"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">
                Date Played
              </label>
              <input
                type="date"
                value={form.played_date}
                onChange={(e) =>
                  setForm({ ...form, played_date: e.target.value })
                }
                required
                max={new Date().toISOString().split("T")[0]}
                className="w-full bg-[#1c2b3a] border border-gray-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#1a7a4a]"
              />
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <button
              type="submit"
              disabled={adding}
              className="flex items-center gap-1 bg-[#1a7a4a] hover:bg-[#15623c] text-white px-4 py-2 rounded-lg text-sm font-semibold transition disabled:opacity-50"
            >
              <Check size={14} /> {adding ? "Saving..." : "Save Score"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="flex items-center gap-1 border border-gray-600 text-gray-400 hover:text-white px-4 py-2 rounded-lg text-sm transition"
            >
              <X size={14} /> Cancel
            </button>
          </div>
        </form>
      )}

      {/* Scores List */}
      {loading ? (
        <div className="text-center py-8 text-gray-500 animate-pulse">
          Loading scores...
        </div>
      ) : scores.length === 0 ? (
        <div className="text-center py-10">
          <Target size={40} className="mx-auto mb-3 text-gray-600" />
          <p className="text-gray-400">No scores yet. Add your first score!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {scores.map((s, i) => (
            <div
              key={s.id}
              className="flex items-center justify-between bg-[#0f1923] rounded-xl px-4 py-3 border border-gray-700/40"
            >
              {editId === s.id ? (
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="number"
                    min="1"
                    max="45"
                    value={editForm.score}
                    onChange={(e) =>
                      setEditForm({ ...editForm, score: e.target.value })
                    }
                    className="w-20 bg-[#1c2b3a] border border-gray-600 text-white rounded-lg px-2 py-1 text-sm focus:outline-none focus:border-[#1a7a4a]"
                  />
                  <input
                    type="date"
                    value={editForm.played_date}
                    onChange={(e) =>
                      setEditForm({ ...editForm, played_date: e.target.value })
                    }
                    className="bg-[#1c2b3a] border border-gray-600 text-white rounded-lg px-2 py-1 text-sm focus:outline-none focus:border-[#1a7a4a]"
                  />
                  <button
                    onClick={() => handleUpdate(s.id)}
                    className="text-green-400 hover:text-green-300"
                  >
                    <Check size={16} />
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-xs text-gray-400 font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <div
                        className={`text-xl font-bold ${scoreColor(s.score)}`}
                      >
                        {s.score} pts
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(s.played_date).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(s)}
                      className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => deleteScore(s.id)}
                      className="w-8 h-8 bg-red-900/30 hover:bg-red-900/50 rounded-lg flex items-center justify-center text-red-400 hover:text-red-300 transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
