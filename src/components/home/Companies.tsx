import { motion } from "motion/react";
import { Building, Factory, HardHat, Home, Landmark, ArrowRight } from "lucide-react";

export function Companies() {
  const companies = [
    {
      name: "Rajesh Construction",
      desc: "Delivering world-class commercial and institutional building projects with precision.",
      icon: <HardHat className="w-8 h-8 text-secondary" />,
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Rajesh Infrastructure",
      desc: "Pioneering monumental bridges, highways, and national infrastructure ventures.",
      icon: <Landmark className="w-8 h-8 text-secondary" />,
      image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Rajesh Realty",
      desc: "Creating premium residential spaces and luxury townships for modern living.",
      icon: <Home className="w-8 h-8 text-secondary" />,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Rajesh Developers",
      desc: "Developing state-of-the-art IT parks, corporate hubs, and retail destinations.",
      icon: <Building className="w-8 h-8 text-secondary" />,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
    },
    {
      name: "Rajesh Industrial",
      desc: "Executing turnkey industrial projects, manufacturing facilities, and warehouses.",
      icon: <Factory className="w-8 h-8 text-secondary" />,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-light" id="companies">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
             <div className="h-[1px] w-8 bg-secondary"></div>
             <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Diversified Excellence</span>
             <div className="h-[1px] w-8 bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Our Group Companies</h2>
          <p className="text-gray-600">A powerful syndicate of specialized divisions working cohesively to deliver comprehensive end-to-end solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {companies.map((company, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={company.image} 
                  alt={company.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors"></div>
              </div>
              <div className="p-8 relative">
                <div className="w-16 h-16 bg-white rounded shadow-lg flex items-center justify-center absolute -top-8 left-8">
                  {company.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-primary mt-6 mb-3">{company.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{company.desc}</p>
                <a href="#" className="inline-flex items-center gap-2 text-secondary font-bold uppercase text-xs tracking-wider group-hover:text-primary transition-colors">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
