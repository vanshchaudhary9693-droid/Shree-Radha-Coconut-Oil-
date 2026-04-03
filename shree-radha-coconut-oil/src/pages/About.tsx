import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Droplets, Heart } from 'lucide-react';
import CategoryAIImage from '../components/CategoryAIImage';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            The Roots of Shree Radha Brand
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Born from the spiritual heart of Rishikesh, Shree Radha is a testament to the timeless healing power of nature.
          </motion.p>
        </div>

        {/* Main Story Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-gray-900">The Roots of Shree Radha</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Nestled in the serene surroundings of HNB Road, Dhalwala in Rishikesh, Shree Radha began not just as a brand, but as a profound reverence for the earth's natural gifts. Surrounded by the majestic Himalayas and the sacred Ganges, our founders realized that true wellness cannot be manufactured—it must be cultivated.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Guided by the visionary leadership of our <strong>Director, Vansh Rathi</strong>, and the meticulous operational excellence of our <strong>Sub-Director, Sonali Chaudhary</strong>, Shree Radha has blossomed from a humble local initiative into a beacon of purity. We recognized that the humble coconut, often called the "Tree of Life," holds incredible nourishing properties when treated with respect and care.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Today, we partner directly with ethical, sustainable farmers to hand-select the finest organic coconuts. Through traditional cold-pressing methods that honor ancient Ayurvedic wisdom, we extract our oils without heat or chemicals. The result? A pristine, nutrient-rich elixir that brings the healing touch of nature directly to your skin, hair, and home.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary rounded-3xl transform translate-x-4 translate-y-4 opacity-20"></div>
            <CategoryAIImage 
              category="Story" 
              alt="The Roots of Shree Radha" 
              className="relative z-10 rounded-3xl shadow-xl w-full aspect-[4/3]"
            />
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-3xl p-12 shadow-sm mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The guiding principles that shape every drop of Shree Radha oil.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Uncompromising Purity</h3>
              <p className="text-gray-600">We believe in the power of raw nature. Zero chemicals, zero preservatives, and absolutely no artificial additives.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ethical Sourcing</h3>
              <p className="text-gray-600">We empower local farming communities, ensuring fair trade practices and sustainable harvesting methods.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Droplets className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cold-Pressed Perfection</h3>
              <p className="text-gray-600">Our extraction process uses zero heat, preserving the vital antioxidants, vitamins, and natural aroma.</p>
            </div>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Meet the Leadership</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary text-2xl font-bold">
                VR
              </div>
              <h3 className="text-xl font-bold text-gray-900">Vansh Rathi</h3>
              <p className="text-highlight font-medium mb-3">Director</p>
              <p className="text-gray-600 text-sm">Driving the strategic vision of Shree Radha, Vansh is dedicated to scaling our impact while fiercely protecting the purity of our products.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary text-2xl font-bold">
                SC
              </div>
              <h3 className="text-xl font-bold text-gray-900">Sonali Chaudhary</h3>
              <p className="text-highlight font-medium mb-3">Sub-Director</p>
              <p className="text-gray-600 text-sm">With a passion for holistic wellness, Sonali oversees product excellence, ensuring every bottle delivers the healing power of nature.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
