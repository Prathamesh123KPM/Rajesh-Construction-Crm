import { motion } from "motion/react";
import { Linkedin, Twitter } from "lucide-react";

export function Leadership() {
  const leaders = [
    {
      name: "Rajesh Kumar",
      role: "Chairman & Founder",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Arun Sharma",
      role: "Managing Director",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Priya Desai",
      role: "Director of Operations",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Mehta Singh",
      role: "Chief Technical Officer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-light" id="leadership">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
             <div className="h-[1px] w-8 bg-secondary"></div>
             <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Our Board</span>
             <div className="h-[1px] w-8 bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Leadership Team</h2>
          <p className="text-gray-600">Visionaries driving our commitment to engineering excellence and sustainable growth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="group"
             >
               <div className="relative overflow-hidden bg-gray-200 mb-6 w-full pt-[120%]">
                 <img 
                   src={leader.image} 
                   alt={leader.name} 
                   className="absolute top-0 left-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                 />
                 <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                   <a href="#" className="w-10 h-10 rounded bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300">
                     <Linkedin className="w-5 h-5"/>
                   </a>
                   <a href="#" className="w-10 h-10 rounded bg-white text-primary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                     <Twitter className="w-5 h-5"/>
                   </a>
                 </div>
               </div>
               <div className="text-center">
                 <h3 className="text-xl font-display font-bold text-primary mb-1">{leader.name}</h3>
                 <p className="text-secondary uppercase tracking-widest text-xs font-semibold">{leader.role}</p>
               </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
