import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Trophy, Calendar, Users } from "lucide-react";

export default function Draws() {
  const [draws, setDraws] = useState([]);
  const [pool, setPool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/api/draws").then((r) => r.json()),
      fetch("http://localhost:5000/api/draws/pool", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
        .then((r) => r.json())
        .catch(() => null),
    ]).then(([drawsData, poolData]) => {
      setDraws(Array.isArray(drawsData) ? drawsData : []);
      setPool(poolData);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0f1923]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Trophy size={14} /> Monthly Prize Draws
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Win <span className="text-[#c9a84c]">Big</span> Every Month
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Match 3, 4 or 5 of your Stableford scores to the draw numbers and
            win your share of the prize pool.
          </p>
        </div>

        {/* Prize Pool Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {[
            {
              label: "5-Number Match",
              share: "40%",
              desc: "Jackpot — rolls over if unclaimed",
              color: "from-yellow-600 to-amber-700",
            },
            {
              label: "4-Number Match",
              share: "35%",
              desc: "Split equally among winners",
              color: "from-blue-600 to-indigo-700",
            },
            {
              label: "3-Number Match",
              share: "25%",
              desc: "Split equally among winners",
              color: "from-green-600 to-emerald-700",
            },
          ].map((tier, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${tier.color} rounded-2xl p-6 text-white`}
            >
              <Trophy size={28} className="mb-3 opacity-80" />
              <h3 className="text-xl font-bold mb-1">{tier.label}</h3>
              <div className="text-4xl font-extrabold mb-2">{tier.share}</div>
              <p className="text-white/70 text-sm">{tier.desc}</p>
            </div>
          ))}
        </div>

        {/* How Draw Works */}
        <div className="bg-[#1c2b3a] rounded-2xl p-8 border border-gray-700/50 mb-14">
          <h2 className="text-2xl font-bold text-white mb-6">
            How The Draw Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Subscribe",
                desc: "Active subscription required to enter",
              },
              {
                step: "02",
                title: "Enter 5 Scores",
                desc: "Log your last 5 Stableford scores",
              },
              {
                step: "03",
                title: "Draw Day",
                desc: "5 numbers drawn on the 1st of each month",
              },
              {
                step: "04",
                title: "Win Prizes",
                desc: "Match 3, 4 or 5 numbers to win",
              },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-[#1a7a4a]/20 text-[#1a7a4a] rounded-xl flex items-center justify-center text-lg font-bold mx-auto mb-3">
                  {s.step}
                </div>
                <h4 className="text-white font-semibold mb-1">{s.title}</h4>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Past Draws */}
        <h2 className="text-2xl font-bold text-white mb-6">Past Draws</h2>
        {loading ? (
          <div className="text-gray-400 animate-pulse text-center py-10">
            Loading draws...
          </div>
        ) : draws.length === 0 ? (
          <div className="text-center py-16 bg-[#1c2b3a] rounded-2xl border border-gray-700/50">
            <Trophy size={48} className="mx-auto mb-4 text-gray-600" />
            <p className="text-gray-400">
              No draws published yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {draws.map((draw) => (
              <div
                key={draw.id}
                className="bg-[#1c2b3a] rounded-2xl p-6 border border-gray-700/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Calendar size={18} className="text-gray-400" />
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
                  </div>
                  <div className="flex gap-2">
                    {draw.draw_numbers?.map((n, i) => (
                      <div
                        key={i}
                        className="w-10 h-10 bg-[#1a7a4a] rounded-full flex items-center justify-center text-white font-bold text-sm"
                      >
                        {n}
                      </div>
                    ))}
                  </div>
                  <div className="text-right">
                    <div className="text-[#c9a84c] font-bold">
                      £{Number(draw.jackpot_amount || 0).toFixed(2)}
                    </div>
                    <div className="text-gray-400 text-xs">Jackpot</div>
                  </div>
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
