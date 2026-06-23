import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section className="py-24 bg-white" id="contact">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
             <div className="h-[1px] w-8 bg-secondary"></div>
             <span className="text-secondary tracking-widest uppercase font-semibold text-sm">Get In Touch</span>
             <div className="h-[1px] w-8 bg-secondary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Let's Build Something Extraordinary Together.</h2>
          <p className="text-gray-600">Connect with our team to discuss your next big project or exploring a partnership.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-5/12 flex flex-col gap-8">
            <h3 className="text-2xl font-display font-bold text-primary mb-2">Corporate Headquarters</h3>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-light group-hover:bg-secondary flex items-center justify-center text-primary rounded shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">Address</h4>
                <p className="text-gray-600 text-sm leading-relaxed">Rajesh Corporate House, 45 Business District, BKC, Mumbai, Maharashtra 400051, India</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-light group-hover:bg-secondary flex items-center justify-center text-primary rounded shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">Phone</h4>
                <p className="text-gray-600 text-sm leading-relaxed">+91 1800 123 4567<br/>+91 22 2345 6789</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-light group-hover:bg-secondary flex items-center justify-center text-primary rounded shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">Email</h4>
                <p className="text-gray-600 text-sm leading-relaxed">info@rajeshgroup.com<br/>careers@rajeshgroup.com</p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-7/12">
            <form className="bg-light p-8 md:p-12 border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-display font-bold text-primary mb-8">Send an Inquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 focus:outline-none focus:border-secondary transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-white border border-gray-200 px-4 py-3 focus:outline-none focus:border-secondary transition-colors" placeholder="john@company.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Phone Number</label>
                  <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 focus:outline-none focus:border-secondary transition-colors" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Interest Area</label>
                  <select className="w-full bg-white border border-gray-200 px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-gray-600">
                    <option>Construction</option>
                    <option>Real Estate</option>
                    <option>Infrastructure</option>
                    <option>Careers</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="mb-8">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-white border border-gray-200 px-4 py-3 focus:outline-none focus:border-secondary transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="button" className="w-full bg-primary text-white font-bold tracking-wider uppercase text-sm px-8 py-4 flex items-center justify-center gap-3 hover:bg-secondary transition-colors group">
                Submit Inquiry <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
