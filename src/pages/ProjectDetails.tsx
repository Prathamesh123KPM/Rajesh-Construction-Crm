import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar, Building, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function ProjectDetails() {
  const { id } = useParams();

  // Mock data for display, in a real app this would come from a database based on ID
  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-8 font-semibold uppercase text-xs tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="w-full lg:w-2/3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="overflow-hidden rounded bg-gray-100 aspect-video mb-8"
            >
              <img 
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop" 
                alt="Project Banner"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Skyline Residences</h1>
            
            <div className="prose prose-lg text-gray-600 max-w-none">
              <p className="lead text-xl mb-6">
                A premium residential development designed for modern urban living, featuring state-of-the-art amenities and sustainable architecture.
              </p>
              <p className="mb-4">
                The Skyline Residences project represents our commitment to redefining luxury living while maintaining ecological responsibility. Spanning over 5 acres in the heart of the city, this project integrates green building principles with cutting-edge smart home technologies.
              </p>
              <p className="mb-8">
                The structure utilizes advanced reinforced concrete framework to ensure maximum seismic resistance, while the facade incorporates energy-efficient glass panels to optimize natural light and reduce thermal load.
              </p>
              
              <h3 className="text-2xl font-display font-bold text-primary mb-4">Key Highlights</h3>
              <ul className="list-none space-y-3 mb-8 pl-0">
                {['IGBC Gold Certified Green Building', 'Automated Smart Home Systems', 'Mivan Formwork Construction Technology', '100% Water Recycling Plant'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="bg-light p-8 border-t-4 border-secondary sticky top-32">
              <h3 className="text-xl font-display font-bold text-primary mb-6">Project Overview</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-white flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Location</h4>
                    <p className="font-semibold text-primary">Mumbai, Maharashtra</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-white flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Category</h4>
                    <p className="font-semibold text-primary">Residential Development</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-white flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Timeline</h4>
                    <p className="font-semibold text-primary">2024 - 2027</p>
                  </div>
                </div>
                
                <div className="pt-6 mt-6 border-t border-gray-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Status</h4>
                  <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary font-bold uppercase tracking-wider text-xs rounded border border-secondary/20">
                    Under Construction
                  </div>
                </div>
                
                <button className="w-full mt-4 bg-primary text-white font-bold tracking-wider uppercase text-sm px-6 py-4 hover:bg-secondary transition-colors text-center">
                  Inquire About Project
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
