import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0a1018] border-t border-gray-800 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold text-white mb-3">
              ⛳ Golf<span className="text-[#1a7a4a]">Give</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A platform where your golf scores help change lives. Play, win,
              and give back — every month.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-gray-400 hover:text-white text-sm transition"
              >
                Home
              </Link>
              <Link
                to="/charities"
                className="text-gray-400 hover:text-white text-sm transition"
              >
                Charities
              </Link>
              <Link
                to="/draws"
                className="text-gray-400 hover:text-white text-sm transition"
              >
                Monthly Draws
              </Link>
              <Link
                to="/register"
                className="text-gray-400 hover:text-white text-sm transition"
              >
                Subscribe
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
            <p className="text-gray-400 text-sm">support@golfgive.com</p>
            <p className="text-gray-400 text-sm mt-2">
              © 2025 GolfGive. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
