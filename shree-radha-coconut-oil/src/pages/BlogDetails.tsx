import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft } from 'lucide-react';

const blogPosts = [
  {
    id: '1',
    title: '10 Amazing Benefits of Virgin Coconut Oil',
    content: `Virgin coconut oil is a true superfood, packed with nutrients that can benefit your entire body. Here are some of the top reasons to incorporate it into your daily routine:

1. **Boosts Heart Health:** The natural saturated fats in coconut oil increase the healthy cholesterol (HDL) in your body.
2. **Encourages Fat Burning:** The medium-chain triglycerides (MCTs) in coconut oil can increase the number of calories your body burns.
3. **Antimicrobial Effects:** Lauric acid, which makes up about 50% of the fatty acids in coconut oil, can kill harmful pathogens like bacteria, viruses, and fungi.
4. **Reduces Hunger:** The MCTs can significantly reduce appetite, which may lead to a spontaneous decrease in calorie intake over the long term.
5. **Protects Skin, Hair, and Teeth:** Many people use it for cosmetic purposes to improve the health and appearance of their skin and hair.

Incorporating virgin coconut oil into your diet and beauty routine is a simple way to boost your overall wellness.`,
    image: 'https://images.unsplash.com/photo-1611078813455-8461159c3952?auto=format&fit=crop&q=80&w=1200',
    date: 'Oct 15, 2023',
    author: 'Dr. Sarah Jenkins',
    category: 'Health'
  },
  {
    id: '2',
    title: 'The Ultimate Coconut Oil Hair Care Routine',
    content: `Coconut oil has been used for centuries as a natural way to keep hair healthy, strong, and shiny. Here's how you can create the ultimate hair care routine:

**Pre-Wash Treatment:**
Apply warm coconut oil to your scalp and hair, focusing on the ends. Leave it on for at least 30 minutes, or overnight for deep conditioning, before washing your hair as usual.

**Frizz Control:**
Rub a tiny amount of coconut oil between your palms and smooth it over the ends of your hair to tame frizz and add shine.

**Scalp Massage:**
Regularly massaging your scalp with coconut oil can improve blood circulation and promote hair growth. Our Herbal Hair Care Oil, infused with Amla and Bhringraj, is perfect for this.

Consistency is key. Make coconut oil a regular part of your routine and watch your hair transform!`,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1200',
    date: 'Sep 28, 2023',
    author: 'Priya Sharma',
    category: 'Beauty'
  },
  {
    id: '3',
    title: 'Cooking with Coconut Oil: A Beginner\'s Guide',
    content: `Coconut oil is a versatile and healthy option for cooking. Its high smoke point makes it ideal for various culinary applications.

**Baking:**
You can substitute coconut oil for butter or vegetable oil in most baking recipes at a 1:1 ratio. It adds a subtle, delicious flavor to baked goods.

**Frying and Sautéing:**
Because of its high smoke point, coconut oil is excellent for frying and sautéing. It won't break down into harmful compounds at high temperatures like some other oils.

**Smoothies and Coffee:**
Add a spoonful of virgin coconut oil to your morning smoothie or coffee for a quick energy boost from the MCTs.

Start experimenting with coconut oil in your kitchen today and discover a healthier way to cook!`,
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&q=80&w=1200',
    date: 'Sep 10, 2023',
    author: 'Chef Marcus',
    category: 'Culinary'
  }
];

export default function BlogDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Article not found</h2>
        <button onClick={() => navigate('/blog')} className="text-primary hover:underline">
          Return to Blog
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <article>
          <div className="mb-8 text-center">
            <span className="inline-block px-3 py-1 bg-secondary text-primary rounded-full text-sm font-bold uppercase tracking-wider mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-gray-500">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{post.author}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden mb-12 aspect-[21/9]">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none text-gray-700">
            {post.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.includes('**\n')) {
                const [heading, ...rest] = paragraph.split('\n');
                return (
                  <div key={index} className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {heading.replace(/\*\*/g, '')}
                    </h3>
                    <p>{rest.join('\n')}</p>
                  </div>
                );
              }
              if (paragraph.startsWith('1. ') || paragraph.startsWith('2. ')) {
                const items = paragraph.split('\n');
                return (
                  <ol key={index} className="list-decimal pl-6 mb-6 space-y-2">
                    {items.map((item, i) => {
                      const text = item.replace(/^\d+\.\s/, '');
                      const boldMatch = text.match(/\*\*(.*?)\*\*/);
                      if (boldMatch) {
                        const boldText = boldMatch[1];
                        const restText = text.replace(`**${boldText}**`, '');
                        return (
                          <li key={i}>
                            <strong className="text-gray-900">{boldText}</strong>{restText}
                          </li>
                        );
                      }
                      return <li key={i}>{text}</li>;
                    })}
                  </ol>
                );
              }
              return <p key={index} className="mb-6">{paragraph}</p>;
            })}
          </div>
        </article>
      </div>
    </div>
  );
}
