import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "../../lib/utils";

const projects = [
  {
    id: "mahavir-universe",
    title: "Mahavir Universe",
    category: "Residential",
    location: "Mumbai",
    status: "Premium Residencies",
    image: "https://rajeshconstruction.com/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-27-at-3.20.04-PM-1.jpeg"
  },
  {
    id: "mahavir-kalp",
    title: "Mahavir Kalp",
    category: "Residential",
    location: "Mumbai",
    status: "2 & 3 BHK Apartments",
    image: "https://dyimg2.realestateindia.com/proj_images/project47629/proj_img-47629-23464_4-770x400.jpg"
  },
  {
    id: "mahavir-emerald",
    title: "Mahavir Emerald",
    category: "Residential",
    location: "Mumbai",
    status: "2 & 3 BHK Apartments",
    image: "https://rajeshconstruction.com/wp-content/uploads/2025/03/typeelementorsiteurlhttpsrajeshconstruction.comwp-jsonelementsid296f98delTypewidgetisInnerfalseisLockedfalsesettingsimageurlhttpsrajeshconstruction.comwp-contentuploads202502WhatsApp-Im-3.png"
  }
];

const categories = ["All", "Residential"];

export function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section className="py-24 bg-white" id="projects">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-8 bg-secondary"></div>
              <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Featured Projects</h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                  filter === cat
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <Link to={`/project/${project.id}`} className="group block relative overflow-hidden rounded-xl bg-gray-100">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                  </div>

                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xs uppercase tracking-wider font-semibold bg-secondary/90 text-primary px-3 py-1 rounded-sm">
                            {project.category}
                          </span>
                          <span className="text-xs uppercase tracking-wider font-medium flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {project.location}
                          </span>
                        </div>
                        <h3 className="text-3xl font-display font-bold mb-2 transform group-hover:-translate-y-1 transition-transform">{project.title}</h3>
                        <p className="text-gray-300 text-sm font-medium">{project.status}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <ArrowUpRight className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
