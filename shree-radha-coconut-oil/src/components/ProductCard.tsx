import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../context/CartContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CategoryAIImage from './CategoryAIImage';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isLoggedIn, openLoginModal } = useAuth();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1, product.sizes?.[0]);
    if (!isLoggedIn) {
      openLoginModal();
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-secondary">
        <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
          <CategoryAIImage 
            category={product.category} 
            alt={product.name} 
            className="w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
          
          <button
            onClick={handleAddToCart}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-primary text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-primary/90 shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
        
        <div className="p-6 text-center">
          <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">
            {product.category}
          </p>
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-primary font-bold text-xl">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </div>
    </Link>
    </motion.div>
  );
}
