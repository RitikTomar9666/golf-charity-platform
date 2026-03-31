import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useAuthStore } from "../store/authStore";
import { api } from "../services/api";
import { Check, Zap, Crown } from "lucide-react";
import toast from "react-hot-toast";

const plans = [
  {
    id: "monthly",
    name: "Monthly",
    price: "£10",
    period: "/month",
    icon: <Zap size={24} />,
    color: "border-[#1a7a4a]",
    badge: null,
    features: [
      "Enter monthly prize draws",
      "Track up to 5 Stableford scores",
      "Support your chosen charity",
      "Win up to £4,000 jackpot",
      "Cancel anytime",
    ],
  },
  {
    id: "yearly",
    name: "Yearly",
    price: "£96",
    period: "/year",
    icon: <Crown size={24} />,
    color: "border-[#c9a84c]",
    badge: "Best Value — Save 20%",
    features: [
      "Everything in Monthly",
      "2 months free (£24 saving)",
      "Priority draw entry",
      "Exclusive yearly badge",
      "Early access to new features",
    ],
  },
];

export default function Subscribe() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(null);

  const handleSubscribe = async (planId) => {
    if (!user) return navigate("/register");
    setLoading(planId);
    const data = await api.post("/api/subscriptions/checkout", {
      plan: planId,
    });
    setLoading(null);
    if (data.error) return toast.error(data.error);
    window.location.href = data.url;
  };

  return (
    <div className="min-h-screen bg-[#0f1923]">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Choose Your <span className="text-[#1a7a4a]">Plan</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Subscribe to enter monthly draws and support your chosen charity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-[#1c2b3a] rounded-2xl p-8 border-2 ${plan.color} relative`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#c9a84c] text-black px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                  {plan.badge}
                </div>
              )}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5
                ${plan.id === "yearly" ? "bg-yellow-400/10 text-[#c9a84c]" : "bg-green-400/10 text-[#1a7a4a]"}`}
              >
                {plan.icon}
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">
                {plan.name}
              </h2>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white">
                  {plan.price}
                </span>
                <span className="text-gray-400 mb-1">{plan.period}</span>
              </div>
              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm text-gray-300"
                  >
                    <Check size={16} className="text-[#1a7a4a] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={loading === plan.id}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 disabled:opacity-50
                  ${
                    plan.id === "yearly"
                      ? "bg-[#c9a84c] hover:bg-[#b8963e] text-black"
                      : "bg-[#1a7a4a] hover:bg-[#15623c] text-white"
                  }`}
              >
                {loading === plan.id
                  ? "Redirecting..."
                  : `Subscribe ${plan.name}`}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          Secure payment via Stripe · Cancel anytime · No hidden fees
        </p>
      </div>
      <Footer />
    </div>
  );
}
