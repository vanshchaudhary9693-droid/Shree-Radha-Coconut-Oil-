import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0">
                SR
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl text-primary tracking-tight leading-none">Shree Radha</span>
                <span className="text-[10px] text-accent font-bold tracking-widest uppercase mt-0.5">Coconut Oil</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary font-medium transition-colors">Home</Link>
            <Link to="/shop" className="text-gray-700 hover:text-primary font-medium transition-colors">Shop</Link>
            <Link to="/blog" className="text-gray-700 hover:text-primary font-medium transition-colors">Blog</Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary font-medium transition-colors">Contact</Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button className="text-gray-600 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/login" className="text-gray-600 hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <Link to="/cart" className="text-gray-600 hover:text-primary relative transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-highlight text-gray-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="text-gray-600 hover:text-primary relative">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-highlight text-gray-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-primary focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-secondary rounded-md font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/shop" className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-secondary rounded-md font-medium" onClick={() => setIsMenuOpen(false)}>Shop</Link>
            <Link to="/blog" className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-secondary rounded-md font-medium" onClick={() => setIsMenuOpen(false)}>Blog</Link>
            <Link to="/contact" className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-secondary rounded-md font-medium" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            <Link to="/login" className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-secondary rounded-md font-medium" onClick={() => setIsMenuOpen(false)}>Login / Signup</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
