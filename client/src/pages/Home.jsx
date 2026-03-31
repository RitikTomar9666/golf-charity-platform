import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Trophy, Heart, Target, ChevronRight, Star } from "lucide-react";

const stats = [
  { value: "£240K+", label: "Prize Pool Distributed" },
  { value: "12,000+", label: "Active Subscribers" },
  { value: "48", label: "Charities Supported" },
  { value: "£96K+", label: "Donated to Charity" },
];

const steps = [
  {
    icon: <Target size={28} />,
    title: "Enter Your Scores",
    desc: "Log your last 5 Stableford scores each month to enter the draw.",
  },
  {
    icon: <Trophy size={28} />,
    title: "Win Monthly Prizes",
    desc: "Match 3, 4 or 5 numbers to win from the monthly prize pool.",
  },
  {
    icon: <Heart size={28} />,
    title: "Support a Charity",
    desc: "A portion of every subscription goes directly to your chosen charity.",
  },
];

const charities = [
  {
    name: "Cancer Research UK",
    raised: "£18,400",
    color: "from-pink-600 to-rose-700",
  },
  { name: "Age UK", raised: "£12,200", color: "from-blue-600 to-indigo-700" },
  {
    name: "St. Jude's Children",
    raised: "£9,800",
    color: "from-purple-600 to-violet-700",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f1923]">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#1a7a4a]/20 border border-[#1a7a4a]/40 text-[#4ade80] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star size={14} /> Monthly draws now open — Join 12,000+ subscribers
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Golf That <span className="text-[#1a7a4a]">Changes</span>
            <br />
            Lives
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Subscribe. Enter your scores. Win monthly prizes. And automatically
            support the charity closest to your heart.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-[#1a7a4a] hover:bg-[#15623c] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-green-900/30"
            >
              Start Playing <ChevronRight size={20} />
            </Link>
            <Link
              to="/charities"
              className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Heart size={20} className="text-[#c9a84c]" /> View Charities
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-[#1c2b3a] rounded-2xl p-6 text-center border border-gray-700/50"
            >
              <div className="text-3xl font-extrabold text-[#1a7a4a]">
                {s.value}
              </div>
              <div className="text-gray-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-gray-400 text-lg">
            Three simple steps to play, win, and give.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-[#1c2b3a] rounded-2xl p-8 border border-gray-700/50 hover:border-[#1a7a4a]/50 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-[#1a7a4a]/20 rounded-xl flex items-center justify-center text-[#1a7a4a] mb-5 group-hover:bg-[#1a7a4a]/30 transition">
                {step.icon}
              </div>
              <div className="text-xs text-[#c9a84c] font-bold uppercase tracking-widest mb-2">
                Step {i + 1}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Charities */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white mb-4">
            Charities We Support
          </h2>
          <p className="text-gray-400 text-lg">
            Your subscription directly funds causes that matter.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {charities.map((c, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${c.color} rounded-2xl p-8 text-white`}
            >
              <Heart size={32} className="mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-2">{c.name}</h3>
              <p className="text-white/70 text-sm mb-4">
                Total raised through GolfGive
              </p>
              <div className="text-3xl font-extrabold">{c.raised}</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/charities"
            className="border border-[#1a7a4a] text-[#1a7a4a] hover:bg-[#1a7a4a] hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200"
          >
            View All Charities
          </Link>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-[#1a7a4a] to-[#0f5c38] rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Play & Give?
          </h2>
          <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of golfers making a difference. Subscribe today and
            enter this month's draw.
          </p>
          <Link
            to="/register"
            className="bg-white text-[#1a7a4a] hover:bg-gray-100 px-10 py-4 rounded-xl font-bold text-lg transition-all duration-200 inline-flex items-center gap-2"
          >
            Subscribe Now <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
