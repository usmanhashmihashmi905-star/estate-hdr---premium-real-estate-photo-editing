
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SERVICES, getIcon } from '../constants';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import ComparisonSlider from '../components/ComparisonSlider';

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams();
  const service = SERVICES.find(s => s.id === serviceId);

  if (!service) return <Navigate to="/services" />;

  return (
    <div className="pt-32 pb-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <Link to="/services" className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold text-sm mb-12 group transition-colors">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to All Services
        </Link>

        <div className="flex flex-col lg:flex-row gap-16 items-start mb-24">
          <div className="lg:w-1/2">
            <div className="mb-6">{getIcon(service.icon)}</div>
            <h1 className="text-5xl font-bold tracking-tight mb-6 dark:text-white">{service.title}</h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              {service.description} {service.benefit}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                  <Check className="w-5 h-5 text-indigo-600" />
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{feat}</span>
                </div>
              ))}
            </div>
            <Link to="/contact" className="px-10 py-5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/20 inline-flex items-center gap-2">
              Book {service.title} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="lg:w-1/2 w-full sticky top-32">
            <ComparisonSlider 
              beforeUrl={`https://picsum.photos/seed/${service.id}-detail-b/1000/750`}
              afterUrl={`https://picsum.photos/seed/${service.id}-detail-a/1000/750`}
            />
          </div>
        </div>

        {/* Pricing Section */}
        <section className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tight dark:text-white">{service.title} Pricing</h2>
            <p className="text-slate-500 dark:text-slate-400">Simple, transparent per-photo pricing for our {service.title.toLowerCase()} service.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {service.packages?.map((pkg) => (
              <div 
                key={pkg.name} 
                className={`relative flex flex-col p-10 rounded-[2rem] border-2 transition-all duration-300 ${
                  pkg.recommended 
                    ? 'border-indigo-600 shadow-2xl shadow-indigo-100 dark:shadow-indigo-900/20 bg-white dark:bg-slate-900 scale-105 z-10' 
                    : 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50'
                }`}
              >
                {pkg.recommended && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                    Recommended
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-2 dark:text-white">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black dark:text-white">{pkg.price}</span>
                    <span className="text-slate-400 font-medium">/ photo</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 py-1.5 border-b border-slate-200 dark:border-slate-700">
                    TAT: {pkg.turnaround}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 py-1.5 border-b border-slate-200 dark:border-slate-700">
                    Revisions: {pkg.revisions}
                  </div>
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <Check className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>

                <Link 
                  to="/contact" 
                  className={`w-full py-4 text-center font-bold rounded-xl transition-all ${
                    pkg.recommended 
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg' 
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ mini block */}
        <section className="mt-32 p-12 bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800">
           <div className="max-w-3xl mx-auto">
             <h3 className="text-2xl font-bold mb-8 text-center dark:text-white">Frequently Asked about {service.title}</h3>
             <div className="space-y-6">
               <div className="space-y-2">
                 <p className="font-bold dark:text-white">How many reference photos do I need to send?</p>
                 <p className="text-slate-600 dark:text-slate-400">For {service.title.toLowerCase()}, 2-3 high-quality samples of your desired style are enough for us to match it perfectly.</p>
               </div>
               <div className="space-y-2">
                 <p className="font-bold dark:text-white">What is the file format for delivery?</p>
                 <p className="text-slate-600 dark:text-slate-400">We deliver high-resolution JPEGs (300 DPI) by default, optimized for both web listings and print materials.</p>
               </div>
             </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default ServiceDetail;
