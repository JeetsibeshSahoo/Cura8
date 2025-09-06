import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-semibold text-amber-500 mb-2">
            cura8.live
          </h3>
          <p className="text-base text-white">Your insider trading intelligence platform</p>
        </div>

        {/* Links */}
        <div className="flex space-x-8 text-base">
          <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          <Link to="/contact" className="hover:text-white">Contact Us</Link>
        </div>
      </div>

      <div className="border-t border-gray-800 py-6 text-center text-base text-gray-500">
        © 2025 cura8.live. Navan AI Pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

