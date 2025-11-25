import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Shield, Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail, Menu, X } from 'lucide-react';
import HomePage from './pages/HomePage';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 py-4 md:py-6 text-white bg-[#0c0a09]/95 border-b border-white/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0">
          <Shield className="w-7 h-7 md:w-8 md:h-8 text-[#b89e72]" />
          <div className="flex flex-col">
            <span className="text-lg md:text-xl tracking-widest font-bold uppercase leading-tight">SVN</span>
            <span className="text-xs md:text-sm tracking-wider font-light">Law Association</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase">
          <Link to="/" className="hover:text-[#b89e72] transition-colors duration-300">Home</Link>
          <Link to="/services" className="hover:text-[#b89e72] transition-colors duration-300">Services</Link>
          <Link to="/about" className="hover:text-[#b89e72] transition-colors duration-300">About us</Link>
          <Link to="/contact" className="hover:text-[#b89e72] transition-colors duration-300">Contact us</Link>
        </div>

        {/* Desktop Contact */}
        <div className="hidden md:flex items-center gap-2 text-sm font-semibold whitespace-nowrap">
          <Phone className="w-4 h-4 text-[#b89e72]" />
          <span>(212) 555-0205</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0c0a09]/98 border-b border-white/10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            <Link
              to="/"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-white/10 rounded-lg hover:text-[#b89e72] transition-all text-sm font-medium uppercase tracking-wide"
            >
              Home
            </Link>
            <Link
              to="/services"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-white/10 rounded-lg hover:text-[#b89e72] transition-all text-sm font-medium uppercase tracking-wide"
            >
              Services
            </Link>
            <Link
              to="/about"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-white/10 rounded-lg hover:text-[#b89e72] transition-all text-sm font-medium uppercase tracking-wide"
            >
              About us
            </Link>
            <Link
              to="/contact"
              onClick={closeMenu}
              className="block px-4 py-3 hover:bg-white/10 rounded-lg hover:text-[#b89e72] transition-all text-sm font-medium uppercase tracking-wide"
            >
              Contact us
            </Link>
            <div className="px-4 py-3 border-t border-white/10 mt-3 flex items-center gap-2 text-sm font-semibold">
              <Phone className="w-4 h-4 text-[#b89e72]" />
              <span>(212) 555-0205</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- COMPONENT 3: Footer ---
const Footer = () => {
  return (
    <footer className="bg-[#0c0a09] text-white pt-16 md:pt-20 pb-8 px-4 md:px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-20">
        
        {/* Col 1: Logo & Socials */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-6 h-6 md:w-7 md:h-7 text-[#b89e72]" />
            <div>
              <div className="text-base md:text-lg tracking-widest font-bold uppercase leading-tight">SVN</div>
              <div className="text-xs md:text-sm tracking-wider font-light">Law Association</div>
            </div>
          </div>
          <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6">
            Providing expert legal services with integrity, professionalism, and dedication to our clients' success.
          </p>
          <div className="flex gap-3 md:gap-4">
            <a href="#" className="bg-[#b89e72] text-white p-2 rounded-full hover:bg-white hover:text-[#0c0a09] cursor-pointer transition-all duration-300 transform hover:scale-110"><Facebook size={16} /></a>
            <a href="#" className="bg-[#b89e72] text-white p-2 rounded-full hover:bg-white hover:text-[#0c0a09] cursor-pointer transition-all duration-300 transform hover:scale-110"><Twitter size={16} /></a>
            <a href="#" className="bg-[#b89e72] text-white p-2 rounded-full hover:bg-white hover:text-[#0c0a09] cursor-pointer transition-all duration-300 transform hover:scale-110"><Linkedin size={16} /></a>
            <a href="#" className="bg-[#b89e72] text-white p-2 rounded-full hover:bg-white hover:text-[#0c0a09] cursor-pointer transition-all duration-300 transform hover:scale-110"><Instagram size={16} /></a>
          </div>
        </div>

        {/* Col 2: Links */}
        <div>
          <h4 className="text-base md:text-lg font-serif mb-6 text-[#b89e72]">Links</h4>
          <ul className="space-y-3 text-xs md:text-sm text-gray-400">
            <li><Link to="/" className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">Home</Link></li>
            <li><Link to="/services" className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">Services</Link></li>
            <li><Link to="/about" className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">Contact Us</Link></li>
          </ul>
        </div>

        {/* Col 3: Find Us */}
        <div>
          <h4 className="text-base md:text-lg font-serif mb-6 text-[#b89e72]">Find Us</h4>
          <div className="space-y-4 text-xs md:text-sm text-gray-400">
            <div className="flex gap-3">
               <MapPin size={16} className="shrink-0 text-[#b89e72] mt-0.5" />
               <p>42 W. Wellington Road<br/>Fairhope AL 36532</p>
            </div>
            <div className="flex gap-3">
               <Phone size={16} className="shrink-0 text-[#b89e72] mt-0.5" />
               <p>(251) 555-0205</p>
            </div>
            <div className="flex gap-3">
               <Mail size={16} className="shrink-0 text-[#b89e72] mt-0.5" />
               <p>svn@lawassociation.com</p>
            </div>
          </div>
        </div>

        {/* Col 4: Practice Areas */}
        <div>
          <h4 className="text-base md:text-lg font-serif mb-6 text-[#b89e72]">Practice Areas</h4>
          <ul className="space-y-3 text-xs md:text-sm text-gray-400">
            <li className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">Banking and Finance</li>
            <li className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">Business Law</li>
            <li className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">Real Estate</li>
            <li className="hover:text-[#b89e72] cursor-pointer transition-colors duration-300">Family Law</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 pt-6 md:pt-8 text-center">
        <p className="text-gray-600 text-xs md:text-sm">Copyright © 2024 SVN Law Association. All rights reserved.</p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#faf9f6] flex flex-col">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
