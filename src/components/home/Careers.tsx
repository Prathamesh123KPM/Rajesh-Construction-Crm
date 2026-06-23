import { motion } from "motion/react";
import { ArrowRight, Briefcase } from "lucide-react";

export function Careers() {
  const jobs = [
    { title: "Senior Civil Engineer", dept: "Construction", location: "Mumbai", type: "Full-Time" },
    { title: "Project Manager", dept: "Infrastructure", location: "Bangalore", type: "Full-Time" },
    { title: "Safety Officer", dept: "HSE", location: "Pune", type: "Full-Time" },
    { title: "Architect", dept: "Design", location: "Mumbai", type: "Full-Time" },
  ];

  return (
    <section className="py-24 bg-primary text-white" id="careers">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <div className="flex items-center gap-3 mb-6">
               <div className="h-[1px] w-12 bg-secondary"></div>
               <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Join Our Team</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-8">Build Your Career<br/>With Us.</h2>
            <p className="text-gray-300 mb-10 leading-relaxed font-light max-w-lg">
              We are always looking for passionate, driven professionals to join our ranks. Discover opportunities to work on landmark projects and shape the future of infrastructure.
            </p>
            <button className="px-8 py-4 bg-secondary text-primary font-bold tracking-wider uppercase text-sm hover:bg-white transition-colors">
              View All Openings
            </button>
          </div>

          <div className="lg:w-1/2">
             <div className="flex flex-col gap-4">
               {jobs.map((job, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.4, delay: idx * 0.1 }}
                   className="bg-white/5 border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/10 transition-colors cursor-pointer group"
                 >
                   <div>
                     <h4 className="text-xl font-display font-semibold mb-2 group-hover:text-secondary transition-colors">{job.title}</h4>
                     <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs font-medium uppercase tracking-wider text-gray-400">
                       <span className="flex items-center gap-1"><Briefcase className="w-3 h-3"/> {job.dept}</span>
                       <span>•</span>
                       <span>{job.location}</span>
                       <span>•</span>
                       <span>{job.type}</span>
                     </div>
                   </div>
                   <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:border-secondary transition-colors">
                      <ArrowRight className="w-4 h-4 text-white group-hover:text-primary" />
                   </div>
                 </motion.div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
