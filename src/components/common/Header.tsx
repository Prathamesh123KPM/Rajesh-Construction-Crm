import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Companies", href: "#companies" },
    { name: "Projects", href: "#projects" },
    { name: "Leadership", href: "#leadership" },
    { name: "Careers", href: "#careers" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = `/${href}`;
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled || !isHomePage
          ? "bg-primary shadow-lg py-4 border-b border-white/10"
          : "bg-transparent py-4 md:py-8 border-b-transparent"
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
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

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="text-gray-300 hover:text-white font-medium text-sm uppercase tracking-wider transition-colors"
            >
              {link.name}
            </button>
          ))}

          <Link
            to="/crm"
            className="px-6 py-2 bg-transparent text-secondary border border-secondary font-semibold text-sm uppercase tracking-wider rounded hover:bg-secondary hover:text-white transition-all text-center"
          >
             CRM Portal
          </Link>
          <button
            onClick={() => handleNavClick("#contact")}
            className="px-6 py-2 bg-secondary text-white font-semibold text-sm uppercase tracking-wider rounded border border-secondary hover:bg-transparent hover:text-secondary transition-all"
          >
             Contact Us
          </button>
        </nav>
 
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white p-2"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
 
      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary overflow-hidden border-t border-white/10 mt-4"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-gray-300 hover:text-white font-medium text-lg uppercase tracking-wider transition-colors py-2"
                >
                  {link.name}
                </button>
              ))}

              <Link
                to="/crm"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full px-6 py-3 bg-transparent text-secondary border border-secondary/30 font-semibold text-sm uppercase tracking-wider rounded text-center block"
              >
                CRM Portal
              </Link>
              <button
                onClick={() => handleNavClick("#contact")}
                className="w-full px-6 py-3 bg-secondary text-white font-semibold text-sm uppercase tracking-wider rounded text-center"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
