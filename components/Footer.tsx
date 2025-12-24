
import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Facebook, Instagram, Twitter, Linkedin, Mail, Phone } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Estate<span className="text-indigo-400">HDR</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Professional real estate photo editing for photographers, agents, and marketing agencies worldwide. Consistent quality, fast delivery.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-indigo-600 transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-white transition-colors">All Services</Link></li>
              <li><Link to="/portfolio" className="text-slate-400 hover:text-white transition-colors">Our Portfolio</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              {SERVICES.slice(0, 5).map(service => (
                <li key={service.id}>
                  <Link to="/services" className="text-slate-400 hover:text-white transition-colors">{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="w-4 h-4" /> 
                <a href="mailto:hello@estatehdr.com" className="hover:text-white">hello@estatehdr.com</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="w-4 h-4" /> 
                <a href="tel:+15551234567" className="hover:text-white">+1 (555) 123-4567</a>
              </li>
              <li className="text-slate-400 text-sm leading-relaxed mt-4">
                Working Hours:<br />
                Mon — Sat: 24 Hours<br />
                Sun: Limited Support
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest font-bold">
          <p>© 2024 ESTATE HDR. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
