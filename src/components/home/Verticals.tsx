import { motion } from "motion/react";
import { Hammer, Truck, Home, Briefcase, Factory, Settings, Wrench, ShieldCheck } from "lucide-react";

export function Verticals() {
  const verticals = [
    { name: "Construction", icon: <Hammer className="w-10 h-10" /> },
    { name: "Infrastructure", icon: <Truck className="w-10 h-10" /> },
    { name: "Residential", icon: <Home className="w-10 h-10" /> },
    { name: "Commercial", icon: <Briefcase className="w-10 h-10" /> },
    { name: "Industrial", icon: <Factory className="w-10 h-10" /> },
    { name: "Contracting", icon: <Settings className="w-10 h-10" /> },
    { name: "Engineering", icon: <Wrench className="w-10 h-10" /> },
    { name: "Management", icon: <ShieldCheck className="w-10 h-10" /> }
  ];

  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 mb-16">
          <div className="lg:w-1/3">
            <div className="flex items-center gap-3 mb-4">
               <div className="h-[1px] w-8 bg-secondary"></div>
               <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">Business <br/> Verticals</h2>
          </div>
          <div className="lg:w-2/3 flex items-end">
            <p className="text-gray-300 font-light leading-relaxed max-w-2xl">
              Our depth of experience spans multiple functional domains, allowing us to deliver specialized, high-performance solutions across the entire lifecycle of any construction or development project.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {verticals.map((v, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.4, delay: i * 0.05 }}
               className="bg-white/5 border border-white/10 p-8 flex flex-col items-center justify-center text-center hover:bg-secondary hover:text-primary transition-colors group cursor-pointer"
             >
               <div className="text-gray-400 group-hover:text-primary transition-colors mb-4 transform group-hover:-translate-y-2 duration-300">
                 {v.icon}
               </div>
               <h4 className="font-display font-semibold tracking-wide uppercase text-sm group-hover:text-primary text-white transition-colors">
                 {v.name}
               </h4>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
