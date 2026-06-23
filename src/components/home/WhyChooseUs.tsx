import { motion } from "motion/react";
import { CheckCircle2, Clock, Users, Lightbulb, Shield, ThumbsUp } from "lucide-react";

export function WhyChooseUs() {
  const reasons = [
    { title: "Quality Excellence", icon: <CheckCircle2 className="w-8 h-8"/>, desc: "Uncompromising standards in every detail." },
    { title: "Timely Delivery", icon: <Clock className="w-8 h-8"/>, desc: "Commitment to schedules without shortcuts." },
    { title: "Experienced Team", icon: <Users className="w-8 h-8"/>, desc: "Industry veterans driving precision." },
    { title: "Innovative Solutions", icon: <Lightbulb className="w-8 h-8"/>, desc: "Modern engineering and sustainable practices." },
    { title: "Safety Standards", icon: <Shield className="w-8 h-8"/>, desc: "Award-winning occupational health safety." },
    { title: "Client Satisfaction", icon: <ThumbsUp className="w-8 h-8"/>, desc: "Long-term relationships built on trust." }
  ];

  return (
    <section className="py-24 bg-light">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Why Choose Rajesh Group</h2>
          <p className="text-gray-600">The pillars of our success that make us the preferred partner for complex projects.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
             <motion.div
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="bg-white p-8 rounded shadow-sm border border-gray-100 hover:border-secondary/50 transition-colors group"
             >
               <div className="w-16 h-16 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white rounded-full flex items-center justify-center mb-6 transition-colors">
                 {reason.icon}
               </div>
               <h3 className="text-xl font-display font-bold text-primary mb-3">{reason.title}</h3>
               <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
