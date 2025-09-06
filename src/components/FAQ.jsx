import React,{ useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "What is cura8.live?", a: "cura8.live is an insider trading intelligence platform that provides real-time alerts and analysis of insider trading activities. We help investors make informed decisions by tracking significant insider moves in the market." },
  { q: "How do I get early access to the platform?", a: "You can join our waitlist by signing up on our homepage. We'll notify you as soon as we launch and give you priority access to our insider trading intelligence platform." },
  { q: "Is the insider trading data legal to use?", a: "Yes, our data is sourced from official SEC filings and other public sources. We only provide information about legal insider trading activities that are publicly disclosed as required by law." },
  { q: "What makes cura8.live different?", a: "We provide real-time alerts, verified data from official sources, and advanced AI-powered analytics to help you identify the most significant insider trading patterns and opportunities." },
  { q: "Do you provide investment advice?", a: "No, we do not provide investment advice. Our platform provides informational data and analysis only. We recommend consulting with qualified financial advisors before making investment decisions." },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 18 },
    show: {
  opacity: 1,
  y: 0,
  transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Frequently Asked Questions
        </h2>

        <motion.div
          className="space-y-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -6, boxShadow: "0 10px 28px 0 rgba(30,58,138,0.08)" }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="bg-white border border-gray-200 rounded-xl shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex justify-between items-center w-full px-6 py-5 text-left"
              >
                <span className="text-gray-900 font-medium">{faq.q}</span>
                <motion.div
                  className="transform origin-center"
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key={`answer-${i}`}
                    layout
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0 }}
                    style={{ originY: 0, overflow: "hidden" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="pt-0 pr-6 pb-6 p-6 px-6 text-gray-500 text-[16px] leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FAQ;
