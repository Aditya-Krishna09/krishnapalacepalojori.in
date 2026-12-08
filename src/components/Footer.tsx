import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-16 md:pt-24 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col items-start">
            <Link to="/" className="mb-6 inline-block">
                <img src={logo} alt="Krishna Palace" className="w-16 h-16 object-contain rounded-full border border-[#A68945]/50 p-1" />
            </Link>
            <h3 className="font-serif text-2xl font-medium tracking-wide mb-2">Krishna Palace</h3>
            <p className="text-xs text-[#A68945] tracking-[0.2em] uppercase mb-4">Deoghar • Jharkhand</p>
            <p className="text-sm font-light text-white/60 leading-relaxed max-w-xs">
              Experience cinematic elegance, royal hospitality, and unforgettable moments in the heart of Palojori.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:ml-12">
            <h4 className="font-serif text-lg text-[#A68945] mb-6 tracking-wider">Explore</h4>
            <div className="flex flex-col space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "Rooms & Suites", path: "/rooms" },
                { name: "Banquet Halls", path: "/banquets" },
                { name: "Fine Dining", path: "/dining" },
                { name: "Gallery", path: "/gallery" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-sm font-light text-white/70 hover:text-[#A68945] transition-colors tracking-wide w-fit">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg text-[#A68945] mb-6 tracking-wider">Experiences</h4>
            <div className="flex flex-col space-y-4 text-sm font-light text-white/70 tracking-wide">
              <p className="hover:text-white transition-colors cursor-default">Luxury Accommodation</p>
              <p className="hover:text-white transition-colors cursor-default">Grand Weddings</p>
              <p className="hover:text-white transition-colors cursor-default">Corporate Events</p>
              <p className="hover:text-white transition-colors cursor-default">In-house Catering</p>
              <p className="hover:text-white transition-colors cursor-default">Event Management</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-[#A68945] mb-6 tracking-wider">Contact Us</h4>
            <div className="flex flex-col space-y-5">
              <a href="https://www.google.com/maps/search/?api=1&query=Krishna+Palace%2C+Near+Bharat+Petrol+Pump%2C+Nawadih%2C+Palojori%2C+Deoghar%2C+Jharkhand+814146" target="_blank" rel="noopener noreferrer" className="flex items-start space-x-4 group w-fit">
                <MapPin className="w-5 h-5 text-[#A68945] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-light text-white/70 group-hover:text-white transition-colors leading-relaxed">
                  Palojori, Deoghar, <br/>Jharkhand - 814146
                </span>
              </a>
              <a href="tel:+919939140758" className="flex items-center space-x-4 group w-fit">
                <Phone className="w-5 h-5 text-[#A68945] group-hover:scale-110 transition-transform" />
                <span className="text-sm font-light text-white/70 group-hover:text-white transition-colors tracking-widest">+91 9939140758</span>
              </a>
              <a href="mailto:krishnapalacepalojori@gmail.com" className="flex items-center space-x-4 group w-fit">
                <Mail className="w-5 h-5 text-[#A68945] group-hover:scale-110 transition-transform" />
                <span className="text-sm font-light text-white/70 group-hover:text-white transition-colors">krishnapalacepalojori@gmail.com</span>
              </a>
              <a href="https://instagram.com/krishnapalacepalojori" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group w-fit">
                <Instagram className="w-5 h-5 text-[#A68945] group-hover:scale-110 transition-transform" />
                <span className="text-sm font-light text-white/70 group-hover:text-white transition-colors tracking-wide">@krishnapalacepalojori</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs font-light text-white/50 tracking-wider">
            © {new Date().getFullYear()} KRISHNA PALACE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6 text-xs font-light text-white/50 tracking-wider">
            <Link to="/privacy" className="hover:text-[#A68945] transition-colors">PRIVACY</Link>
            <Link to="/terms" className="hover:text-[#A68945] transition-colors">TERMS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
