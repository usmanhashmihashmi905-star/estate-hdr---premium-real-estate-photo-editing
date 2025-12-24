
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, HelpCircle } from 'lucide-react';
import { SERVICES, PACKAGES, getIcon } from '../constants';
import ComparisonSlider from '../components/ComparisonSlider';

const Services: React.FC = () => {
  return (
    <div className="pt-32 bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Intro */}
      <section className="container mx-auto px-6 mb-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold tracking-tight mb-6 dark:text-white">Our Services & Pricing</h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed">
            High-quality photo editing tailored for real estate. Whether you shoot HDR, Single Exposure, or Flambient, our team ensures every listing shines.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24">
        <div className="container mx-auto px-6">
          <div className="space-y-32">
            {SERVICES.map((service, idx) => (
              <div key={service.id} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>
                <div className="lg:w-1/2">
                  <div className="mb-6">{getIcon(service.icon)}</div>
                  <h2 className="text-4xl font-bold mb-6 tracking-tight dark:text-white">{service.title}</h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-4 mb-10">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3 font-medium text-slate-800 dark:text-slate-200">
                        <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> {feat}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-lg shadow-slate-200 dark:shadow-none"
                  >
                    Order {service.title} <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
                <div className="lg:w-1/2 w-full">
                  <ComparisonSlider 
                    beforeUrl={`https://picsum.photos/seed/${service.id}-before/800/600`}
                    afterUrl={`https://picsum.photos/seed/${service.id}-after/800/600`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-32 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tight dark:text-white">Flexible Plans for Every Team</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Choose a package that fits your volume or contact us for a custom solution for large agencies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PACKAGES.map((pkg) => (
              <div 
                key={pkg.name} 
                className={`relative flex flex-col p-10 rounded-[2rem] border-2 transition-all duration-300 ${
                  pkg.recommended 
                    ? 'border-indigo-600 shadow-2xl shadow-indigo-100 dark:shadow-indigo-900/20 bg-white dark:bg-slate-900 scale-105 z-10' 
                    : 'border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 bg-slate-50 dark:bg-slate-900/50'
                }`}
              >
                {pkg.recommended && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-2 dark:text-white">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black dark:text-white">{pkg.price}</span>
                    <span className="text-slate-400 font-medium">{pkg.price !== 'Custom' ? '/ photo' : ''}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-white/50 dark:bg-slate-800/50 p-2 rounded-lg">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                    Turnaround: {pkg.turnaround}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-white/50 dark:bg-slate-800/50 p-2 rounded-lg">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                    Revisions: {pkg.revisions}
                  </div>
                  <div className="h-px bg-slate-100 dark:bg-slate-800 my-4" />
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
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-none' 
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {pkg.price === 'Custom' ? 'Contact Us' : 'Choose Plan'}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-20 p-8 bg-slate-50 dark:bg-slate-900/50 rounded-3xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="bg-indigo-600 p-4 rounded-2xl">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <div className="flex-grow">
              <h4 className="text-xl font-bold mb-1 dark:text-white">Need a custom enterprise solution?</h4>
              <p className="text-slate-600 dark:text-slate-400">We offer special bulk pricing and dedicated editor teams for agencies processing 1000+ photos/month.</p>
            </div>
            <Link to="/contact" className="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold dark:text-white rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap">
              Request Bulk Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA Component */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 dark:bg-slate-900/80 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
            <h2 className="text-4xl font-bold text-white mb-6">Experience the Quality</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-10">Send your first project today and see why top real estate photographers choose Estate HDR.</p>
            <Link to="/contact" className="px-10 py-5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/50 flex items-center justify-center">
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
