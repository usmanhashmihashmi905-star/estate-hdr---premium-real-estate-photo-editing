
import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-300">
      <section className="container mx-auto px-6 mb-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6 dark:text-white">Our Editing Showcase</h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          See the consistency and quality of our work across all media categories. Grouped by service to show our versatility.
        </p>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/portfolio/${cat.id}`} 
              className="group flex flex-col bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 dark:hover:shadow-indigo-900/10 transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img 
                  src={cat.thumbnail} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-all duration-500" />
                
                {/* Visual Label showing Service Name */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                    <span className="text-[10px] font-black uppercase tracking-tighter text-indigo-600 block leading-none">Category</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{cat.name}</span>
                  </div>
                </div>

                {/* Hover Caption Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-black/90 to-transparent">
                  <span className="text-white text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Explore {cat.name} Gallery
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{cat.name}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">{cat.description}</p>
                <div className="flex items-center justify-between">
                   <span className="inline-flex items-center gap-2 font-bold text-slate-900 dark:text-slate-200 group-hover:gap-3 transition-all">
                    View Work <ArrowRight className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold text-slate-400 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded">12-24h TAT</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-6 mt-32">
        <div className="bg-indigo-600 dark:bg-indigo-700 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-indigo-200 dark:shadow-none relative overflow-hidden">
          <div className="max-w-xl text-center md:text-left relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Experience consistent high-end quality.</h2>
            <p className="text-indigo-100 text-lg">Send us a test project today and we'll edit your first 3 photos for free to demonstrate our quality.</p>
          </div>
          <Link to="/contact" className="px-12 py-6 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all shadow-xl whitespace-nowrap relative z-10">
            Get Free Trial
          </Link>
          {/* Decorative background element */}
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px]" />
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
