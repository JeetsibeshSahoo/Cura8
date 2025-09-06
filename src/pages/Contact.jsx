import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";


const brandBlue = "text-[#1E3A8A]"; 

// Filled shield SVG to guarantee single-color rendering
function ShieldSolid({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 2l8 4v6c0 5.25-3.75 9.74-8 11-4.25-1.26-8-5.75-8-11V6l8-4z" />
    </svg>
  );
}

function Card({ icon: Icon, title, children }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        boxShadow: "0 8px 24px 0 rgba(30,58,138,0.10)"
      }}
      transition={{ duration: 0.22, ease: "easeInOut" }}
      className="bg-white border border-gray-200 rounded-2xl shadow-[0_6px_24px_rgba(16,24,40,0.06)] p-6 md:p-7 min-h-[190px] flex flex-col cursor-pointer"
      style={{ willChange: 'transform' }}
    >
      <div className="flex items-center mb-4 gap-1">
        {/* Icon can be a React component (passed in) or a Font Awesome class string */}
        {typeof Icon === 'string' ? (
          <i className={`${Icon} mr-2 text-xl ${brandBlue}`} aria-hidden="true" />
        ) : (
          (() => {
            const IconComp = Icon;
            return <IconComp className={`w-6 h-6 mr-3 ${brandBlue}`} />;
          })()
        )}
        <h3 className="font-semibold text-[20px] text-[#1E3A8A] ">{title}</h3>
      </div>
      <div className="text-[#6b7280] text-[16px] leading-relaxed">{children}</div>
    </motion.div>
  );
}

function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <div className="absolute left-0 right-0 top-30 z-40 pointer-events-none">
        <div className="max-w-7xl mx-auto px-16 pointer-events-auto">
          <Link
            to="/"
            className="text-[#1E3A8A] text-[16px] font-medium flex items-center hover:text-blue-500 py-2"
          >
            <i className="fas fa-arrow-left mr-2 text-lg" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </div>
      {/* Main */}
      <main className="flex-1 px-5 pt-[180px] sm:px-8 lg:px-12 py-12  flex justify-center pb-20">
        <div className="w-full max-w-5xl ">

          {/* Title + Subtitle */}
          <h1 className="text-[40px] font-bold text-center text-[#1e3a8a] mb-4">
            Contact Us
          </h1>
          <p className="text-center text-[#6b7280] text-[18px] leading-relaxed mb-12 max-w-[600px] mx-auto">
            Have questions about our insider trading intelligence platform?
            We&apos;re here to help. Reach out to us through any of the methods below.
          </p>

          {/* Cards */}
          <div className="max-w-[800px] mx-auto mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card icon="fas fa-envelope" title="Email Support">
              <p className="mb-2">For general inquiries and support:</p>
              <a
                href="mailto:connect@navan.ai"
                className="font-medium text-[#1E3A8A] hover:underline"
              >
                connect@navan.ai
              </a>
            </Card>

            <Card icon={ShieldSolid} title="Privacy &amp; Legal">
              <p className="mb-2">For privacy and legal matters:</p>
              <a
                href="mailto:connect@navan.ai"
                className="font-medium text-[#1E3A8A] hover:underline"
              >
                connect@navan.ai
              </a>
            </Card>

            <Card icon="fas fa-handshake" title="Partnerships">
              <p className="mb-2">For business partnerships and collaborations:</p>
              <a
                href="mailto:connect@navan.ai"
                className="font-medium text-[#1E3A8A] hover:underline"
              >
                connect@navan.ai
              </a>
            </Card>

            <Card icon="fas fa-clock" title="Response Time">
              <p>
                We typically respond within 24 hours during business days. For urgent
                matters, please include <span className="font-semibold">"URGENT"</span> in
                your subject line.
              </p>
            </Card>
          </div>
          </div>
        </div>
      </main>

      
    </div>
  );
}

export default Contact;
