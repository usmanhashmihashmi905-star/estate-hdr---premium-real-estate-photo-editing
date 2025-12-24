
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Camera, Sun, Moon } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark') || 
           localStorage.getItem('theme') === 'dark';
  });
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsPortfolioOpen(false);
    setIsServicesOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-lg shadow-sm border-b border-slate-100 dark:border-slate-800 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Estate<span className="text-indigo-600">HDR</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link>
          
          {/* Services Dropdown */}
          <div className="relative group">
            <button 
              className="flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              onMouseEnter={() => setIsServicesOpen(true)}
            >
              Services <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            <div 
              className={`absolute top-full -left-4 w-72 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl rounded-xl mt-2 p-2 transition-all duration-200 ${
                isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
              }`}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <Link to="/services" className="block px-4 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">All Services Overview</Link>
              <div className="h-px bg-slate-100 dark:bg-slate-800 my-1" />
              {SERVICES.map(service => (
                <Link 
                  key={service.id} 
                  to={`/services/${service.id}`}
                  className="block px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative group">
            <button 
              className="flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
              onMouseEnter={() => setIsPortfolioOpen(true)}
            >
              Portfolio <ChevronDown className={`w-4 h-4 transition-transform ${isPortfolioOpen ? 'rotate-180' : ''}`} />
            </button>
            <div 
              className={`absolute top-full -left-4 w-64 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl rounded-xl mt-2 p-2 transition-all duration-200 ${
                isPortfolioOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
              }`}
              onMouseLeave={() => setIsPortfolioOpen(false)}
            >
              <Link to="/portfolio" className="block px-4 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">All Categories</Link>
              <div className="h-px bg-slate-100 dark:bg-slate-800 my-1" />
              {CATEGORIES.map(cat => (
                <Link 
                  key={cat.id} 
                  to={`/portfolio/${cat.id}`}
                  className="block px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          
          <Link to="/contact" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all active:scale-95"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Link 
            to="/contact" 
            className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Start Free Trial
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button className="p-2 dark:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 top-[64px] bg-white dark:bg-slate-950 z-40 md:hidden transition-transform duration-300 transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col p-6 gap-6 h-full overflow-y-auto pb-20">
          <Link to="/" className="text-lg font-semibold border-b border-slate-100 dark:border-slate-800 pb-2 dark:text-white">Home</Link>
          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-400">Services</span>
            <Link to="/services" className="pl-4 text-slate-600 dark:text-slate-400 py-1">All Overview</Link>
            {SERVICES.map(service => (
              <Link key={service.id} to={`/services/${service.id}`} className="pl-4 text-slate-600 dark:text-slate-400 py-1">{service.title}</Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-400">Portfolio</span>
            <Link to="/portfolio" className="pl-4 text-slate-600 dark:text-slate-400 py-1">All Categories</Link>
            {CATEGORIES.map(cat => (
              <Link key={cat.id} to={`/portfolio/${cat.id}`} className="pl-4 text-slate-600 dark:text-slate-400 py-1">{cat.name}</Link>
            ))}
          </div>
          <Link to="/contact" className="text-lg font-semibold border-b border-slate-100 dark:border-slate-800 pb-2 dark:text-white">Contact</Link>
          <Link to="/contact" className="mt-4 w-full py-4 bg-indigo-600 text-white text-center font-bold rounded-xl">Get Started</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
