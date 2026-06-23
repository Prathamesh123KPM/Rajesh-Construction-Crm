import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen md:h-screen flex items-center pt-32 pb-12 md:py-0 overflow-hidden" id="hero">
      {/* Background Image / Video Mock */}
      <div className="absolute inset-0 z-0 bg-primary">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover scale-105"
          poster="https://images.unsplash.com/photo-1541881518174-8840af5a30af?q=80&w=2670&auto=format&fit=crop"
        >
          <source src="https://cdn.pixabay.com/video/2019/11/08/28876-372074313_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 text-white flex flex-col items-start pt-4 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-6">
             <div className="h-[1px] w-12 bg-secondary"></div>
             <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Building The Future</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
            Building Excellence.<br/>
            Creating Tomorrow.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed">
            Rajesh Group of Companies delivers innovative construction, infrastructure, and development solutions with quality, trust, and commitment.
          </p>
          
          <div className="flex flex-wrap items-center gap-6">
            <button className="px-8 py-4 bg-secondary text-primary font-bold tracking-wider uppercase text-sm flex items-center gap-3 hover:bg-white transition-colors">
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-8 py-4 bg-transparent text-white border border-white/30 font-bold tracking-wider uppercase text-sm flex items-center gap-3 hover:bg-white/10 transition-colors">
              <Play className="w-4 h-4" /> Watch Video
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16 mt-12 md:mt-24">
          {[
            { value: "50+", label: "Years Experience" },
            { value: "150+", label: "Projects Completed" },
            { value: "25+", label: "Cities Served" },
            { value: "10K+", label: "Happy Customers" }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
              className="flex flex-col border-l border-secondary/30 pl-6"
            >
              <span className="text-4xl text-secondary font-display font-bold mb-1">{stat.value}</span>
              <span className="text-gray-400 text-sm uppercase tracking-wider font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
