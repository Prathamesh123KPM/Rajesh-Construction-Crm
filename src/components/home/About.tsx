import { motion } from "motion/react";

export function About() {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] bg-gray-100 rounded overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" 
                alt="Corporate Office"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10"></div>
            </div>
            {/* Floating Element */}
            <div className="absolute -bottom-8 -right-8 bg-primary p-8 text-white max-w-xs shadow-2xl hidden md:block">
              <h4 className="text-secondary text-5xl font-display font-bold mb-2">1976</h4>
              <p className="text-sm font-light text-gray-300">Established with a vision to transform skylines.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
               <div className="h-[1px] w-12 bg-secondary"></div>
               <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Our Story</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 leading-tight">
              A Legacy of <br/> Uncompromising Quality.
            </h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              For over five decades, Rajesh Group of Companies has been at the forefront of India's infrastructural and real estate evolution. We are more than builders; we are visionaries dedicated to engineering spaces that elevate community living and foster economic growth.
            </p>
            
            <p className="text-gray-600 mb-10 leading-relaxed">
              Our diversified portfolio spans residential developments, commercial hubs, mega-infrastructure projects, and industrial contracting, driven by a steadfast commitment to innovation, safety, and client satisfaction.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-light p-6 border-l-2 border-secondary">
                <h4 className="font-display font-bold text-primary text-xl mb-3">Our Mission</h4>
                <p className="text-sm text-gray-600 leading-relaxed">To deliver iconic projects that redefine excellence, utilizing cutting-edge technology and sustainable practices.</p>
              </div>
              <div className="bg-light p-6 border-l-2 border-secondary">
                <h4 className="font-display font-bold text-primary text-xl mb-3">Our Vision</h4>
                <p className="text-sm text-gray-600 leading-relaxed">To be the most trusted and globally recognized conglomerate, scaling milestones through integrity and value creation.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
