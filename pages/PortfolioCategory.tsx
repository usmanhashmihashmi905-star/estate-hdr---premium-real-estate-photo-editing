
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import ComparisonSlider from '../components/ComparisonSlider';

const PortfolioCategory: React.FC = () => {
  const { categoryId } = useParams();
  const category = CATEGORIES.find(c => c.id === categoryId);

  if (!category) return <Navigate to="/portfolio" />;

  // Generate 8-12 sample items
  const samples = Array.from({ length: 9 }).map((_, idx) => ({
    id: idx,
    title: `${category.name} Sample ${idx + 1}`,
    img: `https://picsum.photos/seed/${category.id}-${idx}/600/450`
  }));

  return (
    <div className="pt-32 pb-24 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-6">
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold text-sm mb-12 group transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to All Categories
        </Link>

        <div className="max-w-4xl mb-20">
          <h1 className="text-5xl font-bold tracking-tight mb-6 dark:text-white">{category.name}</h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
            {category.description} We focus on natural lighting, vertical alignment, and crisp detail. Every photo is manually checked by our QA team before delivery.
          </p>
          <div className="flex flex-wrap gap-4">
            {['12h Delivery', 'Premium Color Grade', 'Unlimited Revisions', 'HQ Retouching'].map(badge => (
              <span key={badge} className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-full uppercase tracking-wider">
                <Check className="w-3 h-3 text-indigo-600" /> {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Featured Comparison Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <ComparisonSlider 
            beforeUrl={`https://picsum.photos/seed/${category.id}-feat-1-b/800/600`}
            afterUrl={`https://picsum.photos/seed/${category.id}-feat-1-a/800/600`}
          />
          <ComparisonSlider 
            beforeUrl={`https://picsum.photos/seed/${category.id}-feat-2-b/800/600`}
            afterUrl={`https://picsum.photos/seed/${category.id}-feat-2-a/800/600`}
          />
        </div>

        {/* Gallery Grid */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 dark:text-white">Gallery Showcase</h2>
          <p className="text-slate-500 dark:text-slate-400">More examples of our work in this style.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {samples.map((sample) => (
            <div key={sample.id} className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-xl dark:hover:shadow-indigo-900/20 transition-all duration-500">
              <img 
                src={sample.img} 
                alt={sample.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" 
              />
              
              {/* Subtle Overlay with Title */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-white text-sm font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {sample.title}
                </span>
                <span className="text-indigo-400 text-xs font-semibold uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                  Full Polish
                </span>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 pointer-events-none">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg font-bold text-xs uppercase tracking-tighter">
                  Expand Details
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Category Specific CTA */}
        <div className="bg-slate-900 dark:bg-slate-900/80 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
          <h2 className="text-4xl font-bold text-white mb-6">Love this style?</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-10">We can replicate this exact look for your own photography. Request a trial batch today.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="px-10 py-5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/50 flex items-center gap-2">
              Request this style <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCategory;
