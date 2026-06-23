import { motion } from "motion/react";
import { Leaf, GraduationCap, Heart } from "lucide-react";
import csr1 from "../../../assets/csr_initiative_tree_planting.png";

export function CSR() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
               <div className="h-[1px] w-12 bg-secondary"></div>
               <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Corporate Social Responsibility</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 leading-tight">
              Giving Back to<br/>Our Communities.
            </h2>
            
            <p className="text-gray-600 mb-10 leading-relaxed">
              We believe that true success is measured not just by structures built, but by lives touched. Our social initiatives are focused on creating sustainable, verifiable impact at the grassroots level.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex gap-6">
                <div className="shrink-0 w-14 h-14 bg-light flex items-center justify-center text-primary rounded-full">
                  <Leaf className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl text-primary mb-2">Sustainable Environment</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">Committed to net-zero carbon footprints across sites and extensive tree-plantation drives.</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="shrink-0 w-14 h-14 bg-light flex items-center justify-center text-primary rounded-full">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl text-primary mb-2">Education for All</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">Building schools and providing scholarships in rural areas adjacent to our major infrastructure projects.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="shrink-0 w-14 h-14 bg-light flex items-center justify-center text-primary rounded-full">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl text-primary mb-2">Community Health</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">Organizing regular health camps and funding local healthcare centers for marginalized communities.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <img src={csr1} alt="CSR 1" className="w-full h-48 sm:h-64 object-cover rounded shadow" />
                <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop" alt="CSR 2" className="w-full h-48 sm:h-64 object-cover rounded shadow sm:mt-8" />
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
