import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { createWhatsAppUrl, getStayInquiryMessage } from "@/lib/whatsapp";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Banquet Halls", path: "/banquets" },
    { name: "Dining", path: "/dining" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? "bg-[#111111]/95 backdrop-blur-md shadow-premium py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <img 
                src={logo} 
                alt="Krishna Palace Logo" 
                className="w-12 h-12 md:w-14 md:h-14 object-contain rounded-full border-2 border-gold/30 group-hover:border-gold transition-colors duration-500" 
              />
            </div>
            <div className="flex flex-col">
              <h2 className="font-serif text-lg md:text-2xl font-medium text-white tracking-wide leading-none">
                Krishna Palace
              </h2>
              <p className="text-[10px] md:text-xs text-gold/80 tracking-[0.2em] uppercase mt-1">
                Deoghar • Jharkhand
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 relative group ${
                  isActive(link.path)
                    ? "text-gold"
                    : "text-white/80 hover:text-gold"
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full ${isActive(link.path) ? 'w-full' : ''}`}></span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+919939140758">
              <Button variant="ghost" size="sm" className="text-white hover:text-gold hover:bg-white/5 uppercase tracking-widest text-[10px] px-4">
                <Phone className="w-3.5 h-3.5 mr-2" />
                Call
              </Button>
            </a>
            <a href={createWhatsAppUrl(getStayInquiryMessage())} target="_blank" rel="noopener noreferrer">
              <Button variant="gold" className="uppercase tracking-[0.15em] text-[10px] px-6 h-10 rounded-none border border-gold/50">
                Book Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-[72px] bg-[#111111] z-40 animate-fade-in px-6 pt-8">
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm uppercase tracking-[0.3em] py-4 border-b border-white/10 transition-colors ${
                    isActive(link.path)
                      ? "text-gold"
                      : "text-white"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-4 pt-6">
                <a href="tel:+919939140758">
                  <Button variant="outline" className="w-full text-white border-white/20 uppercase tracking-widest py-6 rounded-none">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Us
                  </Button>
                </a>
                <a href={createWhatsAppUrl(getStayInquiryMessage())} target="_blank" rel="noopener noreferrer" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="gold" className="w-full uppercase tracking-widest py-6 rounded-none">
                    Book Your Stay
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
