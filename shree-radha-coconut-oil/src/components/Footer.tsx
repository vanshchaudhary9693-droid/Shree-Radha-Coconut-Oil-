import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white text-primary rounded-full flex items-center justify-center font-bold text-xl shrink-0">
                SR
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl tracking-tight leading-none">Shree Radha</span>
                <span className="text-[10px] text-highlight font-bold tracking-widest uppercase mt-0.5">Coconut Oil</span>
              </div>
            </div>
            <p className="text-primary-100 text-sm opacity-90">
              Pure Nature in Every Drop. We bring you the finest organic coconut oil products for a healthier lifestyle.
            </p>
            <div className="text-primary-100 text-sm opacity-90 mt-2 space-y-1">
              <p><span className="font-semibold text-white">Director:</span> Vansh Rathi</p>
              <p><span className="font-semibold text-white">Sub-Director:</span> Sonali Chaudhary</p>
            </div>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-white hover:text-highlight transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-white hover:text-highlight transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white hover:text-highlight transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-highlight">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/shop" className="text-sm hover:text-highlight transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="text-sm hover:text-highlight transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="text-sm hover:text-highlight transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-highlight transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-highlight">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link to="/faq" className="text-sm hover:text-highlight transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="text-sm hover:text-highlight transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/privacy" className="text-sm hover:text-highlight transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-sm hover:text-highlight transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-highlight">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-highlight shrink-0" />
                <span>hnb road dhalwala rishikesh</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-highlight shrink-0" />
                <span>+91 9760043110, +91 5456570232</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-highlight shrink-0" />
                <span>hello@shreeradha.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-80">
            &copy; {new Date().getFullYear()} Shree Radha. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Payment icons placeholder */}
            <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center text-xs">UPI</div>
            <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center text-xs">VISA</div>
            <div className="h-8 w-12 bg-white/10 rounded flex items-center justify-center text-xs">COD</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
