import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: '10 Amazing Benefits of Virgin Coconut Oil',
    excerpt: 'Discover why virgin coconut oil is considered a superfood and how it can improve your overall health and wellness.',
    image: 'https://images.unsplash.com/photo-1611078813455-8461159c3952?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 15, 2023',
    author: 'Dr. Sarah Jenkins',
    category: 'Health'
  },
  {
    id: 2,
    title: 'The Ultimate Coconut Oil Hair Care Routine',
    excerpt: 'Learn the traditional secrets of using coconut oil for longer, stronger, and more lustrous hair.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800',
    date: 'Sep 28, 2023',
    author: 'Priya Sharma',
    category: 'Beauty'
  },
  {
    id: 3,
    title: 'Cooking with Coconut Oil: A Beginner\'s Guide',
    excerpt: 'Everything you need to know about replacing your regular cooking oils with healthier coconut oil.',
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&q=80&w=800',
    date: 'Sep 10, 2023',
    author: 'Chef Marcus',
    category: 'Culinary'
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">The Coconut Journal</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tips, recipes, and insights on living a healthier life with organic coconut products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors">
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
