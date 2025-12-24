
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star, Quote, Award, Trophy, ExternalLink, ShieldCheck } from 'lucide-react';
import ComparisonCarousel from '../components/ComparisonCarousel';
import { SERVICES, TRUST_POINTS, CATEGORIES, getIcon, STATS, TESTIMONIALS, UPWORK_STATS } from '../constants';

const Home: React.FC = () => {
  const HERO_SLIDES = [
    {
      beforeUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      afterUrl: "https://images.unsplash.com/photo-1600585154542-4912f1f20a73?auto=format&fit=crop&q=80&w=1200",
      title: "Premium HDR Merging",
      category: "HDR"
    },
    {
      beforeUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
      afterUrl: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200",
      title: "Modern Virtual Staging",
      category: "STAGING"
    },
    {
      beforeUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      afterUrl: "https://images.unsplash.com/photo-1512918766775-d249d4791336?auto=format&fit=crop&q=80&w=1200",
      title: "Stunning Day to Dusk",
      category: "TWILIGHT"
    }
  ];

  return (
    <div className="overflow-hidden bg-white dark:bg-slate-950">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-40 bg-slate-50 dark:bg-slate-950/50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900 rounded-full mb-6">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-widest">Smarter Real Estate Editing</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]">
              Professional Real Estate Photo <span className="text-indigo-600">Editing Made Simple.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Fast 12-24 hour turnaround, consistent quality, and scalable pricing for photographers and media teams worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/services" 
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-xl hover:shadow-indigo-200 dark:hover:shadow-indigo-900/40 transition-all flex items-center justify-center gap-2 group"
              >
                View Services <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/contact" 
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                Get a Custom Quote
              </Link>
            </div>
          </div>

          {/* Feature Showcase Carousel */}
          <div className="mt-20">
            <ComparisonCarousel slides={HERO_SLIDES} />
          </div>
        </div>
        
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-screen-xl aspect-square opacity-20 dark:opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-full h-full bg-indigo-300 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-full h-full bg-blue-200 rounded-full blur-[120px]" />
        </div>
      </section>

      {/* Upwork Top Rated Plus Banner */}
      <section className="py-20 relative overflow-hidden bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-full mb-6">
                <Award className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span className="text-xs font-bold text-green-700 dark:text-green-400 uppercase tracking-widest">Marketplace Excellence</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight dark:text-white leading-tight">
                We are a <span className="text-green-600">Top Rated Plus</span> Seller for 5 Years.
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Consistency is our core value. As an Upwork Top Rated Plus freelancer team since 2019, we've maintained a 100% Job Success Score while processing over 15,000 project hours for global photography agencies.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">100%</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Job Success Score</div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">5+ Years</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">On Top Rated Plus</div>
                </div>
              </div>
              <a href="#" className="inline-flex items-center gap-2 text-green-600 dark:text-green-400 font-bold hover:underline">
                View our Upwork Profile <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="lg:w-1/2 relative group">
              <div className="relative z-10 p-2 bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl shadow-green-100 dark:shadow-none border border-slate-100 dark:border-slate-700 overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                <div className="aspect-video bg-slate-100 dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800" alt="Upwork Achievement" className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-black/40 backdrop-blur-sm">
                    <Trophy className="w-16 h-16 text-yellow-400 mb-4 animate-bounce" />
                    <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter italic">Top Rated Plus</h3>
                    <p className="text-white/80 font-bold uppercase tracking-widest text-sm">Consistent High Performer</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-green-500/20 rounded-full blur-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-12 bg-indigo-600">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center text-white">
                <div className="mb-2 opacity-80">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-black mb-1 tracking-tight">{stat.value}</div>
                <div className="text-xs md:text-sm font-bold uppercase tracking-widest opacity-70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Proof Section (Upwork Screenshots) */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tight dark:text-white">Wall of Proof</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Real client feedback screenshots from our marketplace profiles. We don't just talk quality—we prove it.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {UPWORK_STATS.feedbackScreenshots.map((shot, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 transition-all hover:shadow-2xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={shot.url} alt={`Feedback from ${shot.client}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1 text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1 truncate">{shot.client}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 italic">"{shot.comment}"</p>
                </div>
                <div className="absolute top-4 right-4 p-2 bg-green-600 rounded-lg text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4 tracking-tight dark:text-white">Our Editing Services</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">We provide the complete range of media services required to market modern real estate listings at the highest level.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-900 hover:shadow-2xl hover:shadow-indigo-50 dark:hover:shadow-indigo-950 transition-all bg-white dark:bg-slate-900 relative">
                {getIcon(service.icon)}
                <h3 className="text-xl font-bold mb-3 dark:text-white">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">{service.benefit}</p>
                <Link to={`/services/${service.id}`} className="text-sm font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials (Text) */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-1 text-indigo-600 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <h2 className="text-4xl font-bold mb-4 tracking-tight dark:text-white">Trusted by 2,400+ Professionals</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Join the photographers and agencies who have automated their post-production with Estate HDR.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testi, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm relative group hover:bg-white dark:hover:bg-slate-800 transition-all">
                <Quote className="absolute top-8 right-8 w-10 h-10 text-indigo-100 dark:text-slate-800" />
                <p className="text-slate-600 dark:text-slate-400 mb-8 italic relative z-10">"{testi.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={testi.avatar} alt={testi.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-50 dark:ring-indigo-900/30" />
                  <div>
                    <h4 className="font-bold dark:text-white">{testi.name}</h4>
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/30 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold mb-8 tracking-tight dark:text-white">Your Workflow, <span className="text-indigo-600">Supercharged.</span></h2>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Upload Your Files', desc: 'Send us your raw brackets or single images via our portal or shared drive.' },
                  { step: '02', title: 'Expert Editing', desc: 'Our pro editors apply HDR merging, color balancing, and premium enhancements.' },
                  { step: '03', title: 'Quality Download', desc: 'Receive high-res, print-ready files within 12-24 hours. Ready for listing.' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-white dark:bg-slate-800 rounded-xl shadow-md flex items-center justify-center text-xl font-black text-indigo-600 dark:text-indigo-400 border border-indigo-50 dark:border-indigo-900/50">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-2 dark:text-white">{item.title}</h4>
                      <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
                <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" alt="Workflow" className="w-full h-auto" />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-200 dark:bg-indigo-900 rounded-full blur-3xl opacity-50 dark:opacity-20 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TRUST_POINTS.map((point, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center">
                  {point.icon}
                </div>
                <h4 className="text-xl font-bold dark:text-white">{point.title}</h4>
                <p className="text-slate-600 dark:text-slate-400">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="bg-indigo-600 dark:bg-indigo-700 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-200 dark:shadow-none">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to send your first batch?</h2>
              <p className="text-indigo-100 text-lg mb-10 leading-relaxed">
                Join thousands of photographers who have automated their editing workflow. Get your first 3 photos edited for free.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all shadow-xl">
                  Try for Free
                </Link>
                <Link to="/services" className="w-full sm:w-auto px-10 py-5 bg-indigo-700 text-white font-bold rounded-2xl hover:bg-indigo-800 transition-all border border-indigo-500">
                  See Pricing
                </Link>
              </div>
              <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-indigo-200 text-sm font-medium">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 12h Turnaround</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Quality Guarantee</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Cancel Anytime</span>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-50" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-800 rounded-full blur-[100px] opacity-50" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
