import React from "react";
import { motion } from "framer-motion";
import { Bell } from "lucide-react";


function InsiderSignalCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-[350px] mx-auto relative">
      {/* Badge aligned to the top-right */}
      <div className="flex justify-end">
        <motion.div
          className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-400 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm mb-6"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Bell className="w-4 h-4 mr-2" />
          Insider Signal Detected
        </motion.div>
      </div>

      {/* Chart line with dots */}
      <div className="relative h-24 flex items-center justify-center">
        {/* Gradient line */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-900 via-blue-600 to-yellow-500" />

        {/* Dots */}
        <div className="absolute top-[30%] left-[25%] w-2 h-2 bg-blue-900 rounded-full"></div>
        <div className="absolute top-[50%] left-[50%] w-2 h-2 bg-blue-900 rounded-full"></div>
        <div className="absolute top-[35%] left-[70%] w-2 h-2 bg-blue-900 rounded-full"></div>
      </div>
    </div>
  );
}

function Hero() {
  // Animation variants 
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.48,
        delay: i * 0.06,
        ease: [0.22, 1, 0.36, 1], // easeOut-ish cubic
      },
    }),
  };

  const line = {
    hidden: { opacity: 0, y: 18 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.46, delay: i * 0.06, ease: "easeInOut" },
    }),
  };

  const float = {
    hidden: { y: 0 },
    show: {
      y: [0, -8, 0],
      transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <section className="bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-10">
        {/* Left Content */}
        <motion.div
          variants={container}
          // Render in final state on load so it doesn't animate on refresh
          initial="show"
        >
          <motion.span
            className="inline-flex items-center bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white px-4 py-2 rounded-full text-sm font-medium shadow"
            variants={fadeUp}
            custom={0}
          >
            {/* Font Awesome chart-line icon for exact match */}
            <i className="fas fa-chart-line w-5 h-5 mr-2 flex-shrink-0" aria-hidden="true" />
            Insider Trading Intelligence
          </motion.span>

          <motion.h1 className="mt-6 text-[56px] font-bold leading-[1.2] text-gray-900">
            <motion.span className="block" variants={line} custom={0}>
              Stop Missing
            </motion.span>
            <motion.span className="block bg-gradient-to-br from-yellow-600 to-yellow-400 bg-clip-text text-transparent" variants={line} custom={1}>
              Million-Dollar
            </motion.span>
            <motion.span className="block" variants={line} custom={2}>
              Insider Signals
            </motion.span>
          </motion.h1>

          <motion.p className="mt-6 text-xl text-gray-500" variants={fadeUp} custom={3}>
            Get exclusive access to insider trading data that moves markets. Join hundreds of investors who are already ahead of the curve.
          </motion.p>

          {/* Signup Card */}
          <motion.div
            className="mt-10 bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg"
            variants={fadeUp}
            custom={4}
            whileHover={{ translateY: -4 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Get Early Access</h3>

            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Select your portfolio size</option>
              <option>$10k - $50k</option>
              <option>$50k - $200k</option>
              <option>$200k+</option>
            </select>

            <button className="w-full bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white font-semibold py-3 rounded-lg shadow hover:opacity-90 transition">
              Get Insider Access →
            </button>

            <p className="mt-3 text-sm text-gray-500 text-center">
              Join 500+ investors already on the waitlist
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side Illustration */}
        <div
        className="flex justify-center lg:justify-center"
        >
          <InsiderSignalCard />
        </div>
        
      </div>
    </section>
  );
}

export default Hero;
