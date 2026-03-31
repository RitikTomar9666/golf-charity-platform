import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ScoreEntry from "../components/dashboard/ScoreEntry";
import { api } from "../services/api";
import { Trophy, Heart, CreditCard, Clock, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function Dashboard() {
  const { profile } = useAuthStore();
  const [winnings, setWinnings] = useState([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (searchParams.get("success") === "true") {
      toast.success("Subscription activated! Welcome to GolfGive 🎉");
    }
    api.get("/api/winners/my").then((data) => {
      setWinnings(Array.isArray(data) ? data : []);
    });
  }, []);

  const totalWon = winnings.reduce((sum, w) => sum + (w.prize_amount || 0), 0);

  const cards = [
    {
      icon: <CreditCard size={22} />,
      label: "Subscription",
      value: profile?.subscription_status === "active" ? "Active" : "Inactive",
      sub: profile?.subscription_plan
        ? `${profile.subscription_plan} plan`
        : "Not subscribed",
      color:
        profile?.subscription_status === "active"
          ? "text-green-400"
          : "text-red-400",
      bg:
        profile?.subscription_status === "active"
          ? "bg-green-400/10"
          : "bg-red-400/10",
      action:
        profile?.subscription_status !== "active"
          ? () => navigate("/subscribe")
          : null,
      actionLabel: "Subscribe Now",
    },
    {
      icon: <Heart size={22} />,
      label: "Charity",
      value: profile?.selected_charity_id ? "Selected ✓" : "Not Selected",
      sub: `${profile?.charity_contribution_percent || 10}% contribution`,
      color: "text-pink-400",
      bg: "bg-pink-400/10",
      action: !profile?.selected_charity_id
        ? () => navigate("/charities")
        : null,
      actionLabel: "Choose Charity",
    },
    {
      icon: <Trophy size={22} />,
      label: "Total Winnings",
      value: `£${totalWon.toFixed(2)}`,
      sub: `${winnings.length} prize${winnings.length !== 1 ? "s" : ""} won`,
      color: "text-[#c9a84c]",
      bg: "bg-yellow-400/10",
    },
    {
      icon: <Clock size={22} />,
      label: "Next Draw",
      value: "1st of Month",
      sub: "Enter 5 scores to qualify",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f1923]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">
            Welcome back,{" "}
            <span className="text-[#1a7a4a]">
              {profile?.full_name || "Player"}
            </span>{" "}
            👋
          </h1>
          <p className="text-gray-400 mt-1">
            Here's your overview for this month's draw.
          </p>
        </div>

        {/* Subscription Alert */}
        {profile?.subscription_status !== "active" && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CreditCard size={20} className="text-yellow-400" />
              <span className="text-yellow-300 text-sm font-medium">
                Subscribe to enter monthly draws and win prizes!
              </span>
            </div>
            <button
              onClick={() => navigate("/subscribe")}
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-2 rounded-xl text-sm font-bold transition"
            >
              Subscribe Now
            </button>
          </div>
        )}

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {cards.map((c, i) => (
            <div
              key={i}
              className="bg-[#1c2b3a] rounded-2xl p-5 border border-gray-700/50"
            >
              <div
                className={`w-10 h-10 ${c.bg} ${c.color} rounded-xl flex items-center justify-center mb-3`}
              >
                {c.icon}
              </div>
              <div className="text-gray-400 text-xs">{c.label}</div>
              <div className={`text-lg font-bold mt-1 ${c.color}`}>
                {c.value}
              </div>
              <div className="text-xs text-gray-500 mt-1">{c.sub}</div>
              {c.action && (
                <button
                  onClick={c.action}
                  className="mt-3 text-xs text-[#1a7a4a] hover:underline font-medium"
                >
                  {c.actionLabel} →
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Entry */}
          <ScoreEntry />

          {/* Winnings */}
          <div className="bg-[#1c2b3a] rounded-2xl p-6 border border-gray-700/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-yellow-400/10 rounded-xl flex items-center justify-center">
                <Trophy size={20} className="text-[#c9a84c]" />
              </div>
              <h2 className="text-lg font-bold text-white">My Winnings</h2>
            </div>

            {winnings.length === 0 ? (
              <div className="text-center py-10">
                <Trophy size={40} className="mx-auto mb-3 text-gray-600" />
                <p className="text-gray-400 text-sm">
                  No wins yet — keep playing!
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Enter 5 scores to qualify for draws
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {winnings.map((w) => (
                  <div
                    key={w.id}
                    className="flex items-center justify-between bg-[#0f1923] rounded-xl px-4 py-3 border border-gray-700/40"
                  >
                    <div>
                      <div
                        className={`text-xs font-bold px-2 py-1 rounded-full inline-block mb-1
                        ${
                          w.match_type === "5-match"
                            ? "bg-yellow-400/10 text-yellow-400"
                            : w.match_type === "4-match"
                              ? "bg-blue-400/10 text-blue-400"
                              : "bg-green-400/10 text-green-400"
                        }`}
                      >
                        {w.match_type}
                      </div>
                      <div className="text-gray-400 text-xs">
                        {w.draws?.draw_date
                          ? new Date(w.draws.draw_date).toLocaleDateString(
                              "en-GB",
                            )
                          : "—"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold">
                        £{Number(w.prize_amount || 0).toFixed(2)}
                      </div>
                      <div
                        className={`text-xs ${w.payment_status === "paid" ? "text-green-400" : "text-yellow-400"}`}
                      >
                        {w.payment_status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
