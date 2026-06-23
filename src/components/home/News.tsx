import { motion } from "motion/react";
import { ArrowRight, Calendar } from "lucide-react";

export function News() {
  const articles = [
    {
      title: "Rajesh Group bags ₹500 Cr Highway Project in Maharashtra",
      category: "Company News",
      date: "Oct 15, 2026",
      image: "https://images.unsplash.com/photo-1541881518174-8840af5a30af?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Sustainable Practices in Modern High-Rise Construction",
      category: "Industry Insights",
      date: "Oct 02, 2026",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop",
    },
    {
      title: "Annual Leadership Summit 2026 Concludes in Mumbai",
      category: "Events",
      date: "Sep 28, 2026",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop",
    }
  ];

  return (
    <section className="py-24 bg-light">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex justify-between items-end mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
               <div className="h-[1px] w-8 bg-secondary"></div>
               <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Media Hub</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">News & Insights</h2>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 text-primary font-bold uppercase text-sm tracking-wider hover:text-secondary transition-colors">
            View All News <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="bg-white group cursor-pointer border border-gray-100 hover:shadow-xl transition-all"
             >
               <div className="overflow-hidden aspect-video relative">
                 <img 
                   src={article.image} 
                   alt={article.title} 
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 />
                 <div className="absolute top-4 left-4 bg-secondary text-primary text-xs font-bold uppercase py-1 px-3">
                   {article.category}
                 </div>
               </div>
               <div className="p-8">
                 <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">
                   <Calendar className="w-3 h-3" /> {article.date}
                 </div>
                 <h3 className="text-xl font-display font-bold text-primary mb-4 leading-snug group-hover:text-secondary transition-colors">
                   {article.title}
                 </h3>
                 <span className="inline-flex items-center gap-2 text-gray-400 font-bold uppercase text-xs tracking-wider group-hover:text-primary transition-colors">
                   Read Article <ArrowRight className="w-3 h-3" />
                 </span>
               </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
