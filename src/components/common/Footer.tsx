import { Link } from "react-router-dom";
import { Building2, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary pt-20 pb-10 text-white shadow-inner relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center shadow-sm shrink-0">
                 <Building2 className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-display font-bold text-xl leading-none tracking-wide uppercase">
                  Rajesh Group
                </span>
                <span className="text-secondary text-xs uppercase tracking-widest font-medium mt-1">
                  Of Companies
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light">
              Building excellence and creating tomorrow. A diversified corporate group driving innovation in construction, real estate, and infrastructure.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-300 hover:bg-secondary hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-300 hover:bg-secondary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-300 hover:bg-secondary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Business Divisions */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6 flex items-center gap-2">
              <span className="w-3 h-0.5 bg-secondary"></span> Business Divisions
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Rajesh Construction</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Rajesh Infrastructure</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Rajesh Realty</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Rajesh Developers</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Rajesh Industrial</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6 flex items-center gap-2">
              <span className="w-3 h-0.5 bg-secondary"></span> Quick Links
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#projects" className="hover:text-secondary transition-colors">Featured Projects</a></li>
              <li><a href="#leadership" className="hover:text-secondary transition-colors">Leadership Team</a></li>
              <li><a href="#careers" className="hover:text-secondary transition-colors">Careers</a></li>
              <li><a href="#contact" className="hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6 flex items-center gap-2">
              <span className="w-3 h-0.5 bg-secondary"></span> Contact Us
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-400">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span>Rajesh Corporate House,<br/>Business District, Mumbai,<br/>Maharashtra 400001, India</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>+91 1800 123 4567</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span>info@rajeshgroup.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {currentYear} Rajesh Group of Companies. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <a href="#" className="hover:text-gray-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
