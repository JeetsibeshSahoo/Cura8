import React from "react";
import { Zap, Shield, BarChart2 } from "lucide-react";

function Features() {
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-white" />,
      title: "Real-Time Alerts",
      desc: "Get instant notifications when insiders make significant moves in stocks you're tracking.",
    },
    {
      icon: <Shield className="w-6 h-6 text-white" />,
      title: "Verified Data",
      desc: "All insider trading data is sourced from official SEC filings and verified for accuracy.",
    },
    {
      icon: <BarChart2 className="w-6 h-6 text-white" />,
      title: "Advanced Analytics",
      desc: "Our AI-powered platform analyzes patterns and provides actionable insights.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-14">
          Why Choose cura8.live?
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition p-8 text-center"
            >
              {/* Circle icon */}
              <div className="w-[60px] h-[60px] mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-800 shadow-md mb-6">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-base leading-normal">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;

