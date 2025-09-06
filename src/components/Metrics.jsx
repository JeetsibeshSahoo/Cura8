import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

function useCountUp(target, duration = 1200, startOnInView = false, inViewRef) {
  const [value, setValue] = useState(0);
  const rafRef = useRef();

  useEffect(() => {
    let start = null;
    const cleanTarget = Number(String(target).replace(/[^0-9.-]+/g, "")) || 0;

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setValue(Math.floor(progress * cleanTarget));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    }

    // if not waiting for inView, start immediately
    if (!startOnInView) {
      rafRef.current = requestAnimationFrame(step);
    }

    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, startOnInView]);

  return [value, setValue];
}

function CountUp({ children, className, duration = 1200 }) {
  const text = String(children);
  // extract suffix (non-digit at end)
  const suffixMatch = text.match(/[^0-9.,\s]+$/);
  const suffix = suffixMatch ? suffixMatch[0] : "";
  const numeric = text.replace(/[^0-9.-]+/g, "");
  const target = Number(numeric) || 0;

  const [count, setCount] = useState(0);
  const ref = useRef();

  useEffect(() => {
    let rafId;
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) rafId = requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            rafId = requestAnimationFrame(step);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  const formatted = count.toLocaleString();
  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}

function Metrics() {
  const metrics = [
    { number: "500", label: "Investors signed up on the waitlist" },
    { number: "$25", label: "Portfolio Value Tracked" },
    { number: "95", label: "Signal Accuracy" },
  ];

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="py-20 bg-gray-50">
      <motion.div
        className="max-w-5xl mx-auto px-6 grid gap-10 text-center md:grid-cols-3"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {metrics.map((m, i) => (
          <motion.div key={i} variants={item}>
            <p className="text-4xl md:text-5xl font-bold text-blue-900">
              <CountUp>{m.number}</CountUp>
            </p>
            <p className="mt-2 text-gray-500 text-base font-medium mb-2">{m.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Metrics;
