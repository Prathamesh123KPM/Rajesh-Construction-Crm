import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";

function Counter({ end, suffix = "" }: { end: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <span ref={ref} className="text-secondary">
      {count}{suffix}
    </span>
  );
}

export function Achievements() {
  const stats = [
    { value: 50, suffix: "+", label: "Years of Legacy" },
    { value: 150, suffix: "+", label: "Projects Delivered" },
    { value: 50, suffix: "+", label: "Industry Awards" },
    { value: 10, suffix: "K+", label: "Happy Families" },
  ];

  return (
    <section className="py-24 bg-dark relative overflow-hidden text-white" id="achievements">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481253127861-534498168948?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Milestones of Excellence</h2>
          <p className="text-gray-400 font-light">Recognized globally for our commitment to quality, sustainable development, and community impact.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-3xl sm:text-5xl md:text-7xl font-display font-bold mb-4 flex items-center justify-center">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="w-12 h-[2px] bg-secondary mb-4"></div>
              <span className="text-gray-300 font-medium tracking-widest uppercase text-sm">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
