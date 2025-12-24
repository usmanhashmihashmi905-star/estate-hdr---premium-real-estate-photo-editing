
import React from 'react';
import { 
  Camera, 
  Layers, 
  Sunset, 
  Trash2, 
  Home, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Layout,
  Users,
  Image as ImageIcon,
  CheckCircle,
  Trophy,
  Award,
  Star
} from 'lucide-react';
import { ServiceInfo, PackageInfo, PortfolioCategory } from './types';

export const SERVICES: ServiceInfo[] = [
  {
    id: 'hdr',
    title: 'HDR Bracketing',
    description: 'Perfectly balanced exposures with stunning detail in shadows and highlights. The gold standard for real estate.',
    benefit: 'High dynamic range with natural color preservation.',
    icon: 'Layers',
    features: ['Window Pulls', 'Color Correction', 'Vertical Straightening', 'Sky Replacement'],
    packages: [
      { name: 'HDR Basic', price: '$0.80', turnaround: '24h', revisions: '1', features: ['Up to 3 Brackets', 'Basic Alignment', 'Color Fix'] },
      { name: 'HDR Pro', price: '$1.50', turnaround: '12h', revisions: 'Unlimited', recommended: true, features: ['Unlimited Brackets', 'Window Pulls', 'Sky Swap', 'Lawn Fix'] },
      { name: 'HDR Elite', price: '$2.50', turnaround: '6h', revisions: 'Unlimited', features: ['High-End Retouching', 'Object Removal (Small)', 'Priority Lane'] }
    ]
  },
  {
    id: 'virtual-staging',
    title: 'Virtual Staging',
    description: 'Transform empty spaces into inviting homes with premium 3D furniture models that match any style.',
    benefit: 'Help buyers visualize the potential of every room.',
    icon: 'Layout',
    features: ['Modern Furniture Library', 'Realistic Lighting/Shadows', 'Fast 24-48h Delivery', 'Style Customization'],
    packages: [
      { name: 'Standard', price: '$15.00', turnaround: '48h', revisions: '1', features: ['1 Style Selection', 'Standard Lighting', 'High Res Export'] },
      { name: 'Premium', price: '$25.00', turnaround: '24h', revisions: '3', recommended: true, features: ['Full Style Control', 'Advanced Shadows', 'Commercial Furniture'] },
      { name: 'Full House', price: '$99.00', turnaround: '72h', revisions: 'Unlimited', features: ['Up to 5 Rooms', 'Cohesive Design', 'Source Files'] }
    ]
  },
  {
    id: 'day-to-dusk',
    title: 'Day to Dusk',
    description: 'Capture attention with atmospheric twilight conversions. No need to wait for the golden hour.',
    benefit: 'Increase listing engagement by up to 300%.',
    icon: 'Sunset',
    features: ['Custom Sky Overlays', 'Interior Light Glow', 'Exterior Lighting Effects', 'Street Lamp Glow'],
    packages: [
      { name: 'Basic Dusk', price: '$4.00', turnaround: '24h', revisions: '1', features: ['Sky Overlay', 'Window Warmth'] },
      { name: 'Atmospheric', price: '$8.00', turnaround: '12h', revisions: 'Unlimited', recommended: true, features: ['Custom Sunset Colors', 'Street Light Glow', 'Shadow Realism'] }
    ]
  },
  {
    id: 'single-exposure',
    title: 'Single Exposure',
    description: 'Quick, professional enhancement for single raw or jpeg images. Great for budget listings.',
    benefit: 'Fast turnaround and professional polish.',
    icon: 'Camera',
    features: ['Brightness/Contrast', 'Lens Correction', 'Sharpening', 'Color Balance'],
    packages: [
      { name: 'Express', price: '$0.50', turnaround: '12h', revisions: 'None', features: ['Color Balancing', 'Lens Fix'] },
      { name: 'Standard', price: '$0.90', turnaround: '12h', revisions: '1', recommended: true, features: ['High Detail Polish', 'Sharpening', 'Sky Fix'] }
    ]
  },
  {
    id: 'flambient',
    title: 'Flambient Exposure',
    description: 'Expert merging of Flash and Ambient layers for the most realistic and crisp interior shots.',
    benefit: 'Highest quality detail and color accuracy.',
    icon: 'Zap',
    features: ['Precision Merging', 'Color Cast Removal', 'Glossy Surface Correction', 'Texture Enhancement'],
    packages: [
      { name: 'Flambient Pro', price: '$2.00', turnaround: '24h', revisions: '2', features: ['2-Layer Merge', 'Color Cast Fix'] },
      { name: 'Flambient Ultra', price: '$3.50', turnaround: '12h', revisions: 'Unlimited', recommended: true, features: ['Multi-Layer Blend', 'Glare Removal', 'Premium Polish'] }
    ]
  },
  {
    id: 'object-removal',
    title: 'Object Removal',
    description: 'Clean up cluttered spaces by removing cars, garbage bins, or personal items seamlessly.',
    benefit: 'Create a clean, distraction-free viewing experience.',
    icon: 'Trash2',
    features: ['Content-Aware Filling', 'Natural Texture Matching', 'Seamless Blending', 'Large Object Support'],
    packages: [
      { name: 'Simple', price: '$2.00', turnaround: '24h', revisions: '1', features: ['Small Items', 'Personal Photos'] },
      { name: 'Complex', price: '$10.00', turnaround: '48h', revisions: 'Unlimited', recommended: true, features: ['Large Items', 'Cars', 'Construction Debris'] }
    ]
  }
];

// Added CATEGORIES export to fix module errors
export const CATEGORIES: PortfolioCategory[] = [
  {
    id: 'hdr-interiors',
    name: 'HDR Interiors',
    description: 'Crisp, natural-looking interior shots with balanced lighting and perfect window pulls.',
    thumbnail: 'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hdr-exteriors',
    name: 'HDR Exteriors',
    description: 'Vibrant exterior photography with sky replacement and lawn enhancement.',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'virtual-staging',
    name: 'Virtual Staging',
    description: 'High-end 3D furniture placement to make empty properties feel like home.',
    thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'day-to-dusk',
    name: 'Day to Dusk',
    description: 'Transforming daytime shots into beautiful, glowing twilight masterpieces.',
    thumbnail: 'https://images.unsplash.com/photo-1512918766775-d249d4791336?auto=format&fit=crop&q=80&w=800'
  }
];

// Added PACKAGES export to fix module errors
export const PACKAGES: PackageInfo[] = [
  {
    name: 'Pay As You Go',
    price: '$0.80',
    turnaround: '24 Hours',
    revisions: '1',
    features: ['No Monthly Fee', 'Standard HDR Editing', 'Single Exposure Fix', 'Email Support']
  },
  {
    name: 'Pro Photographer',
    price: '$0.65',
    turnaround: '12 Hours',
    revisions: 'Unlimited',
    recommended: true,
    features: ['Priority Processing', 'Custom Style Matching', 'Advanced Object Removal', 'Dedicated Editor']
  },
  {
    name: 'Agency Elite',
    price: 'Custom',
    turnaround: 'Under 12h',
    revisions: 'Unlimited',
    features: ['API Integration', 'Bulk Discounts', 'White-label Portal', 'Dedicated Account Manager']
  }
];

export const UPWORK_STATS = {
  status: "Top Rated Plus",
  years: "5 Years",
  jobSuccess: "100%",
  totalHours: "15,000+",
  feedbackScreenshots: [
    { url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600", client: "Upwork Enterprise Client", comment: "Exceptional quality and speed." },
    { url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600", client: "US Photography Agency", comment: "5 years of consistent excellence." },
    { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600", client: "Real Estate Group", comment: "The only team we trust for HDR." }
  ]
};

export const TESTIMONIALS = [
  {
    name: "Marcus Thorne",
    role: "Real Estate Photographer",
    content: "The HDR merging from Estate HDR is unmatched. I've tried many services, but their attention to window pulls and natural color is what keeps me coming back.",
    avatar: "https://i.pravatar.cc/150?u=marcus"
  },
  {
    name: "Sarah Jenkins",
    role: "Agency Owner",
    content: "Scaling my agency was impossible until I found Estate HDR. Their 12-hour turnaround for our Pro plan allows us to deliver to clients faster than ever.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "David Chen",
    role: "Architectural Photographer",
    content: "The virtual staging is incredibly realistic. My clients are often surprised when I tell them the furniture isn't actually there. Top tier work.",
    avatar: "https://i.pravatar.cc/150?u=david"
  }
];

export const STATS = [
  { label: 'Happy Clients', value: '2,400+', icon: <Users className="w-5 h-5" /> },
  { label: 'Photos Edited', value: '12M+', icon: <ImageIcon className="w-5 h-5" /> },
  { label: 'Avg. Turnaround', value: '14 Hours', icon: <Clock className="w-5 h-5" /> },
  { label: 'Quality Score', value: '99.8%', icon: <CheckCircle className="w-5 h-5" /> },
];

export const TRUST_POINTS = [
  { title: 'Consistency', desc: 'Every batch looks exactly like the last.', icon: <ShieldCheck className="w-6 h-6" /> },
  { title: 'Speed', desc: '12-24 hour turnaround as standard.', icon: <Clock className="w-6 h-6" /> },
  { title: 'Experience', desc: '10M+ photos edited for top agencies.', icon: <Sparkles className="w-6 h-6" /> },
];

export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Layers': return <Layers className="w-10 h-10 text-indigo-600 mb-4" />;
    case 'Layout': return <Layout className="w-10 h-10 text-indigo-600 mb-4" />;
    case 'Sunset': return <Sunset className="w-10 h-10 text-indigo-600 mb-4" />;
    case 'Camera': return <Camera className="w-10 h-10 text-indigo-600 mb-4" />;
    case 'Zap': return <Zap className="w-10 h-10 text-indigo-600 mb-4" />;
    case 'Trash2': return <Trash2 className="w-10 h-10 text-indigo-600 mb-4" />;
    default: return <Home className="w-10 h-10 text-indigo-600 mb-4" />;
  }
};
