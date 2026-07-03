import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, Heart, Star, ArrowRight, ChevronLeft, ChevronRight,
  Shield, Headphones, Brain, TrendingUp, Building2,
  Home as HomeIcon, Landmark, Store, Briefcase, Trees, Factory, Grid3x3,
  Phone, Facebook, Instagram, Linkedin, Youtube, Twitter,
  Bed, Bath, Square, Eye, SlidersHorizontal, Award,
  Users, BarChart3, Globe, Smartphone, Play, ChevronDown,
  BadgeCheck, Clock, DollarSign, ArrowUpRight,
} from 'lucide-react';
import api from '../services/api/axios';
import { Property } from '@estatehub/shared';

// ─── Animation Variants ───────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

// ─── Animated Counter ─────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Section Wrapper ──────────────────────────────────────────────────
function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────
const CITIES = [
  { name: 'Islamabad', listings: 12400, avgPrice: '1.2 Cr', img: 'https://images.unsplash.com/photo-1609621838510-5ad474b7d25d?w=600&q=80' },
  { name: 'Lahore', listings: 18700, avgPrice: '95 Lac', img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80' },
  { name: 'Karachi', listings: 22300, avgPrice: '85 Lac', img: 'https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?w=600&q=80' },
  { name: 'Rawalpindi', listings: 8900, avgPrice: '78 Lac', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80' },
  { name: 'Peshawar', listings: 4200, avgPrice: '55 Lac', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80' },
  { name: 'Multan', listings: 3800, avgPrice: '48 Lac', img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80' },
  { name: 'Faisalabad', listings: 5600, avgPrice: '60 Lac', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80' },
  { name: 'Gujranwala', listings: 2900, avgPrice: '42 Lac', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80' },
];

const CATEGORIES = [
  { name: 'Houses', icon: HomeIcon, count: '24,500+', color: 'from-blue-500 to-blue-600', bg: 'bg-blue-50' },
  { name: 'Apartments', icon: Building2, count: '18,200+', color: 'from-indigo-500 to-indigo-600', bg: 'bg-indigo-50' },
  { name: 'Commercial', icon: Briefcase, count: '8,400+', color: 'from-violet-500 to-violet-600', bg: 'bg-violet-50' },
  { name: 'Plots', icon: Grid3x3, count: '31,700+', color: 'from-emerald-500 to-emerald-600', bg: 'bg-emerald-50' },
  { name: 'Farmhouses', icon: Trees, count: '3,200+', color: 'from-green-500 to-green-600', bg: 'bg-green-50' },
  { name: 'Offices', icon: Landmark, count: '6,800+', color: 'from-amber-500 to-amber-600', bg: 'bg-amber-50' },
  { name: 'Shops', icon: Store, count: '11,300+', color: 'from-orange-500 to-orange-600', bg: 'bg-orange-50' },
  { name: 'Industrial', icon: Factory, count: '2,100+', color: 'from-rose-500 to-rose-600', bg: 'bg-rose-50' },
];

const FEATURES = [
  { icon: BadgeCheck, title: 'Verified Listings', desc: 'Every property is physically verified by our on-ground team before going live.', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: Shield, title: 'Secure Transactions', desc: 'Bank-level encryption and escrow services protect every deal on our platform.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: Users, title: 'Trusted Agents', desc: '5,000+ REAP-certified agents with verified credentials and performance ratings.', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: SlidersHorizontal, title: 'Advanced Search', desc: 'AI-powered filters help you discover the perfect property in minutes.', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: Headphones, title: '24/7 Support', desc: 'Round-the-clock dedicated support team available via chat, call, and email.', color: 'text-rose-600', bg: 'bg-rose-50' },
  { icon: Brain, title: 'AI Recommendations', desc: 'Smart property suggestions based on your preferences and browsing patterns.', color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

const AGENTS = [
  { name: 'Ahmed Raza Khan', role: 'Senior Property Advisor', city: 'Islamabad', rating: 4.9, reviews: 312, listings: 87, exp: '12 yrs', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { name: 'Sara Malik', role: 'Luxury Real Estate Expert', city: 'Lahore', rating: 4.8, reviews: 247, listings: 64, exp: '9 yrs', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name: 'Usman Tariq', role: 'Commercial Specialist', city: 'Karachi', rating: 4.7, reviews: 198, listings: 52, exp: '7 yrs', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { name: 'Ayesha Noor', role: 'Residential Expert', city: 'Rawalpindi', rating: 4.9, reviews: 284, listings: 73, exp: '11 yrs', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { name: 'Bilal Hassan', role: 'Investment Consultant', city: 'Islamabad', rating: 4.8, reviews: 156, listings: 45, exp: '6 yrs', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { name: 'Fatima Sheikh', role: 'Property Manager', city: 'Lahore', rating: 4.7, reviews: 221, listings: 58, exp: '8 yrs', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' },
];

const TESTIMONIALS = [
  { name: 'Hassan Ali', loc: 'Islamabad', rating: 5, text: 'EstateHub made finding my dream home effortless. The verified listings gave me complete confidence throughout the process. Highly recommended!', img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80' },
  { name: 'Zara Hussain', loc: 'Lahore', rating: 5, text: 'As a first-time buyer, I was nervous. EstateHub\'s team guided me every step of the way. Found a beautiful apartment in DHA within 2 weeks!', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80' },
  { name: 'Kamran Aslam', loc: 'Karachi', rating: 5, text: 'Sold my property in 3 weeks at a price above asking. The platform exposure and agent network is unmatched in Pakistan.', img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&q=80' },
  { name: 'Sana Batool', loc: 'Rawalpindi', rating: 5, text: 'The AI property recommendations are incredible. It understood exactly what I was looking for and found options I hadn\'t even considered.', img: 'https://images.unsplash.com/photo-1546961342-ea5f62d9e2f5?w=100&q=80' },
];

const BLOGS = [
  { tag: 'Buying Guide', title: 'Complete Guide to Buying Property in Pakistan 2024', desc: 'Everything you need to know about property registration, transfer fees, and due diligence.', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80', mins: '8 min read', date: 'Jun 18, 2024' },
  { tag: 'Investment', title: 'Top 5 Investment Hotspots in Islamabad This Year', desc: 'Analysis of the fastest-growing sectors with highest ROI potential for real estate investors.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80', mins: '6 min read', date: 'Jun 15, 2024' },
  { tag: 'Market News', title: 'Pakistan Real Estate Market Outlook Q3 2024', desc: 'Expert analysis of pricing trends, demand patterns, and regulatory changes shaping the market.', img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80', mins: '10 min read', date: 'Jun 10, 2024' },
];

const PROPERTY_IMGS = [
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
];

// ─── Helpers ──────────────────────────────────────────────────────────
function formatPrice(price: number, purpose: string) {
  const formatted = price >= 10000000
    ? `${(price / 10000000).toFixed(1)} Cr`
    : price >= 100000
      ? `${(price / 100000).toFixed(0)} Lac`
      : `PKR ${price.toLocaleString()}`;
  return purpose === 'RENT' ? `${formatted}/mo` : formatted;
}

// ─── Main Component ───────────────────────────────────────────────────
export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [purpose, setPurpose] = useState<'SALE' | 'RENT'>('SALE');
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredProps, setFeaturedProps] = useState<Property[]>([]);
  const [latestProps, setLatestProps] = useState<Property[]>([]);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [agentSlide, setAgentSlide] = useState(0);
  const [testimonialSlide, setTestimonialSlide] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    api.get('/properties', { params: { status: 'LIVE' } })
      .then(r => {
        const props = r.data as Property[];
        setFeaturedProps(props.slice(0, 8));
        setLatestProps(props.slice(8, 16));
      })
      .catch(() => {});
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => setTestimonialSlide(p => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ purpose });
    if (city) params.set('search', city);
    if (propertyType) params.set('type', propertyType);
    if (searchQuery) params.set('search', searchQuery);
    navigate(`/search?${params.toString()}`);
  };

  const agentsPerPage = 3;
  const maxAgentSlide = Math.ceil(AGENTS.length / agentsPerPage) - 1;

  return (
    <div className="flex flex-col w-full bg-white">

      {/* ════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85"
            alt="Luxury property"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-transparent" />
        </div>

        {/* Floating shapes */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 pt-32">
          {/* Trust Pills */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-8"
          >
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-xs font-semibold">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" /> 100K+ Verified Listings
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-xs font-semibold">
              <Shield className="h-3.5 w-3.5 text-blue-400" /> Secure & Trusted
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-xs font-semibold">
              <Award className="h-3.5 w-3.5 text-amber-400" /> #1 in Pakistan
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5">
              Find Your Dream
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Property With Confidence
              </span>
            </h1>
            <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
              Buy, Sell, and Rent Properties Across Pakistan Through EstateHub — Your Most Trusted Real Estate Partner
            </p>
          </motion.div>

          {/* Search Panel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl">
              {/* Tabs */}
              <div className="flex mb-2">
                {(['SALE', 'RENT'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setPurpose(tab)}
                    className={`px-6 py-2.5 text-sm font-bold rounded-xl transition-all ${purpose === tab
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'text-white/70 hover:text-white'}`}
                  >
                    {tab === 'SALE' ? '🏠 Buy' : '🔑 Rent'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {/* City */}
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <select
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="w-full pl-9 pr-3 py-3.5 bg-white rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none"
                  >
                    <option value="">Select City</option>
                    {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                </div>

                {/* Property Type */}
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <select
                    value={propertyType}
                    onChange={e => setPropertyType(e.target.value)}
                    className="w-full pl-9 pr-3 py-3.5 bg-white rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none"
                  >
                    <option value="">Property Type</option>
                    {['House', 'Apartment', 'Plot', 'Commercial', 'Office', 'Shop', 'Farmhouse', 'Industrial'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>

                {/* Search Input */}
                <div className="relative lg:col-span-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Area, society, address..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-3.5 bg-white rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-slate-400"
                  />
                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Search className="h-4 w-4" /> Search Properties
                </button>
              </form>
            </div>

            {/* Quick Stats below search */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
              {[
                { val: '100,000+', label: 'Listed Properties' },
                { val: '50+', label: 'Cities Covered' },
                { val: '5,000+', label: 'Verified Agents' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-white font-black text-lg">{s.val}</p>
                  <p className="text-slate-400 text-xs font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50"
        >
          <span className="text-xs font-medium">Scroll to Explore</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════
          TRUST INDICATORS
      ════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { target: 100000, suffix: '+', label: 'Properties Listed' },
              { target: 10000, suffix: '+', label: 'Happy Clients' },
              { target: 5000, suffix: '+', label: 'Verified Agents' },
              { target: 50, suffix: '+', label: 'Cities Covered' },
            ].map(({ target, suffix, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className="text-3xl sm:text-4xl font-black text-white">
                  <AnimatedCounter target={target} suffix={suffix} />
                </div>
                <p className="text-blue-200 text-sm font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PROPERTY CATEGORIES
      ════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">Browse By Type</span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">Property Categories</h2>
              <p className="text-slate-500 mt-3 max-w-xl mx-auto">Explore thousands of properties across all categories — from luxury homes to commercial investments</p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <motion.button
                    key={cat.name}
                    variants={scaleIn}
                    whileHover={{ y: -6, scale: 1.03 }}
                    onClick={() => navigate(`/search?type=${cat.name}`)}
                    className="flex flex-col items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-100 transition-all group"
                  >
                    <div className={`h-12 w-12 rounded-xl ${cat.bg} flex items-center justify-center`}>
                      <Icon className={`h-6 w-6 bg-gradient-to-br ${cat.color} bg-clip-text`} style={{ color: 'transparent', filter: 'drop-shadow(0 0 0.5px currentColor)' }} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 group-hover:text-blue-700 transition-colors">{cat.name}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{cat.count}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FEATURED PROPERTIES
      ════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">Hand-Picked</span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">Featured Properties</h2>
              </div>
              <button
                onClick={() => navigate('/search')}
                className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-800 transition"
              >
                View All <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {featuredProps.length === 0 ? (
              // Skeleton Placeholders
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden bg-slate-100 animate-pulse">
                    <div className="h-48 bg-slate-200" />
                    <div className="p-4 space-y-3">
                      <div className="h-3 bg-slate-200 rounded w-2/3" />
                      <div className="h-4 bg-slate-200 rounded w-full" />
                      <div className="h-3 bg-slate-200 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProps.map((prop, idx) => (
                  <motion.div
                    key={prop.id}
                    variants={fadeUp}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all cursor-pointer"
                    onClick={() => navigate(`/properties/${prop.id}`)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={prop.images?.[0] || PROPERTY_IMGS[idx % PROPERTY_IMGS.length]}
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex gap-1.5">
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${prop.purpose === 'SALE' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'}`}>
                          For {prop.purpose === 'SALE' ? 'Sale' : 'Rent'}
                        </span>
                        <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-amber-400 text-amber-900">
                          ✦ Featured
                        </span>
                      </div>
                      {/* Wishlist */}
                      <button
                        onClick={e => { e.stopPropagation(); toggleWishlist(prop.id); }}
                        className={`absolute top-3 right-3 h-8 w-8 rounded-full flex items-center justify-center shadow-md transition-all ${wishlist.has(prop.id) ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-400 hover:text-rose-500'}`}
                      >
                        <Heart className="h-4 w-4" fill={wishlist.has(prop.id) ? 'currentColor' : 'none'} />
                      </button>
                      {/* Quick View */}
                      <button
                        onClick={e => { e.stopPropagation(); navigate(`/properties/${prop.id}`); }}
                        className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/95 text-slate-800 text-xs font-bold rounded-full opacity-0 group-hover:opacity-100 transition-all flex items-center gap-1.5 shadow-lg"
                      >
                        <Eye className="h-3.5 w-3.5" /> Quick View
                      </button>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center gap-1 mb-1">
                        <BadgeCheck className="h-3.5 w-3.5 text-blue-500" />
                        <span className="text-[10px] font-bold text-blue-600">VERIFIED</span>
                      </div>
                      <p className="text-xl font-black text-slate-900 mb-1">{formatPrice(prop.price, prop.purpose)}</p>
                      <h3 className="text-sm font-bold text-slate-700 leading-snug mb-2 line-clamp-1">{prop.title}</h3>
                      <div className="flex items-center gap-1 text-slate-400 text-xs mb-3">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{prop.address}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-500 text-xs border-t border-slate-50 pt-3">
                        <span className="flex items-center gap-1"><Bed className="h-3.5 w-3.5" /> 4 Beds</span>
                        <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> 3 Baths</span>
                        <span className="flex items-center gap-1"><Square className="h-3.5 w-3.5" /> 2,400 sqft</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          POPULAR CITIES
      ════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">Explore Pakistan</span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">Popular Cities</h2>
              <p className="text-slate-500 mt-3 max-w-xl mx-auto">Discover properties in Pakistan's most sought-after cities</p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {CITIES.slice(0, 4).map(city => (
                <motion.div
                  key={city.name}
                  variants={scaleIn}
                  whileHover={{ y: -6 }}
                  onClick={() => navigate(`/search?search=${city.name}`)}
                  className="relative rounded-2xl overflow-hidden h-48 sm:h-64 cursor-pointer group"
                >
                  <img src={city.img} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-black text-lg">{city.name}</h3>
                    <p className="text-slate-300 text-xs font-medium">{city.listings.toLocaleString()} listings</p>
                    <p className="text-blue-300 text-xs font-semibold mt-1">Avg: {city.avgPrice}</p>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-white/95 text-blue-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      Explore <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              {CITIES.slice(4).map(city => (
                <motion.div
                  key={city.name}
                  variants={scaleIn}
                  whileHover={{ y: -6 }}
                  onClick={() => navigate(`/search?search=${city.name}`)}
                  className="relative rounded-2xl overflow-hidden h-36 cursor-pointer group"
                >
                  <img src={city.img} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="text-white font-bold text-sm">{city.name}</h3>
                    <p className="text-slate-300 text-[10px]">{city.listings.toLocaleString()} listings</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          WHY CHOOSE ESTATEHUB
      ════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">Our Advantages</span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">Why Choose EstateHub?</h2>
              <p className="text-slate-500 mt-3 max-w-xl mx-auto">Pakistan's most advanced real estate platform built with technology, trust, and transparency.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map(f => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="group p-6 rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all"
                  >
                    <div className={`h-12 w-12 rounded-2xl ${f.bg} flex items-center justify-center mb-4`}>
                      <Icon className={`h-6 w-6 ${f.color}`} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TOP AGENTS
      ════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">Our Experts</span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">Top Verified Agents</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAgentSlide(p => Math.max(0, p - 1))}
                  disabled={agentSlide === 0}
                  className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-400 hover:text-blue-600 transition disabled:opacity-30"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setAgentSlide(p => Math.min(maxAgentSlide, p + 1))}
                  disabled={agentSlide === maxAgentSlide}
                  className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-400 hover:text-blue-600 transition disabled:opacity-30"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>

            <div className="overflow-hidden">
              <motion.div
                animate={{ x: `${-agentSlide * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="flex gap-6"
                style={{ width: `${Math.ceil(AGENTS.length / agentsPerPage) * 100}%` }}
              >
                {AGENTS.map(agent => (
                  <motion.div
                    key={agent.name}
                    whileHover={{ y: -6 }}
                    className="flex-1 min-w-0 bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:border-blue-100 transition-all"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <img
                        src={agent.img}
                        alt={agent.name}
                        className="h-16 w-16 rounded-2xl object-cover border-2 border-blue-100"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-slate-900 truncate">{agent.name}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{agent.role}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          <span className="text-xs text-slate-400">{agent.city}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="text-center p-2 bg-slate-50 rounded-xl">
                        <div className="flex items-center justify-center gap-0.5">
                          <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                          <span className="text-sm font-black text-slate-900">{agent.rating}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">{agent.reviews} reviews</p>
                      </div>
                      <div className="text-center p-2 bg-slate-50 rounded-xl">
                        <p className="text-sm font-black text-slate-900">{agent.listings}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Listings</p>
                      </div>
                      <div className="text-center p-2 bg-slate-50 rounded-xl">
                        <p className="text-sm font-black text-slate-900">{agent.exp}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Experience</p>
                      </div>
                    </div>

                    <button className="w-full py-2.5 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-sm font-bold transition-all flex items-center justify-center gap-2">
                      <Phone className="h-4 w-4" /> Contact Agent
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          MARKET INSIGHTS
      ════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=50')] bg-cover opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-blue-400 font-bold text-sm uppercase tracking-widest">Data-Driven</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">Property Market Insights</h2>
              <p className="text-slate-400 mt-3 max-w-xl mx-auto">Real-time market data and price trends to help you make smarter investment decisions</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {[
                { icon: TrendingUp, label: 'Avg Price Growth', val: '+18.4%', sub: 'Year on Year', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                { icon: BarChart3, label: 'Active Listings', val: '100,240', sub: 'Across Pakistan', color: 'text-blue-400', bg: 'bg-blue-500/10' },
                { icon: DollarSign, label: 'Avg Plot Price', val: '65 Lac', sub: '5 Marla in DHA', color: 'text-amber-400', bg: 'bg-amber-500/10' },
                { icon: Globe, label: 'Transactions', val: '4,200+', sub: 'Monthly', color: 'text-violet-400', bg: 'bg-violet-500/10' },
              ].map(s => {
                const Icon = s.icon;
                return (
                  <motion.div key={s.label} variants={scaleIn} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                    <div className={`h-11 w-11 ${s.bg} rounded-xl flex items-center justify-center mb-4`}>
                      <Icon className={`h-5 w-5 ${s.color}`} />
                    </div>
                    <p className="text-slate-400 text-xs font-semibold mb-1">{s.label}</p>
                    <p className={`text-2xl font-black ${s.color}`}>{s.val}</p>
                    <p className="text-slate-500 text-xs mt-1">{s.sub}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Trend bars */}
            <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-6">Price Trend by City (PKR Lac — Avg 5 Marla Plot)</h3>
              <div className="space-y-4">
                {[
                  { city: 'Islamabad (F-6)', val: 420, max: 500 },
                  { city: 'DHA Lahore', val: 280, max: 500 },
                  { city: 'DHA Karachi', val: 310, max: 500 },
                  { city: 'Bahria Town RWP', val: 185, max: 500 },
                  { city: 'Bahria Town LHR', val: 220, max: 500 },
                ].map(({ city, val, max }) => (
                  <div key={city} className="flex items-center gap-4">
                    <span className="text-slate-400 text-xs w-40 shrink-0">{city}</span>
                    <div className="flex-1 bg-white/5 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(val / max) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      />
                    </div>
                    <span className="text-white font-bold text-xs w-16 text-right">{val} Lac</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          LATEST PROPERTIES
      ════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                  <Clock className="h-3 w-3" /> Just Added
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Latest Properties</h2>
              </div>
              <button onClick={() => navigate('/search')} className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-800 transition">
                Browse All <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {(latestProps.length > 0 ? latestProps : featuredProps).slice(0, 6).map((prop) => (
                <motion.div
                  key={prop.id + '-latest'}
                  variants={fadeUp}
                  whileHover={{ x: 4 }}
                  className="group flex gap-4 p-4 rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-md transition-all cursor-pointer bg-white"
                  onClick={() => navigate(`/properties/${prop.id}`)}
                >
                  <div className="relative h-28 w-36 shrink-0 rounded-xl overflow-hidden">
                    <img
                      src={prop.images?.[0] || PROPERTY_IMGS[0]}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${prop.purpose === 'SALE' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'}`}>
                        {prop.purpose === 'SALE' ? 'Sale' : 'Rent'}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-lg font-black text-blue-700">{formatPrice(prop.price, prop.purpose)}</p>
                        <button onClick={e => { e.stopPropagation(); toggleWishlist(prop.id); }} className={`h-7 w-7 rounded-full flex items-center justify-center transition ${wishlist.has(prop.id) ? 'bg-rose-100 text-rose-500' : 'text-slate-300 hover:text-rose-400'}`}>
                          <Heart className="h-4 w-4" fill={wishlist.has(prop.id) ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <h3 className="text-sm font-bold text-slate-800 line-clamp-1">{prop.title}</h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-1 truncate">
                        <MapPin className="h-3 w-3 shrink-0" /> {prop.address}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400 text-xs">
                      <span className="flex items-center gap-1"><Bed className="h-3.5 w-3.5" /> 3 Beds</span>
                      <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> 2 Baths</span>
                      <span className="flex items-center gap-1"><Square className="h-3.5 w-3.5" /> 1,800 sqft</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">What People Say</span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">Client Testimonials</h2>
            </motion.div>

            <div className="relative max-w-3xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialSlide}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100/50 text-center"
                >
                  <div className="flex justify-center mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-lg leading-relaxed font-medium italic mb-8">
                    "{TESTIMONIALS[testimonialSlide].text}"
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <img
                      src={TESTIMONIALS[testimonialSlide].img}
                      alt={TESTIMONIALS[testimonialSlide].name}
                      className="h-12 w-12 rounded-full object-cover border-2 border-blue-200"
                    />
                    <div className="text-left">
                      <p className="font-bold text-slate-900">{TESTIMONIALS[testimonialSlide].name}</p>
                      <p className="text-slate-400 text-xs flex items-center gap-1"><MapPin className="h-3 w-3" />{TESTIMONIALS[testimonialSlide].loc}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center gap-2 mt-6">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialSlide(i)}
                    className={`h-2 rounded-full transition-all ${i === testimonialSlide ? 'w-8 bg-blue-600' : 'w-2 bg-slate-300'}`}
                  />
                ))}
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          BLOG
      ════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Section>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">Knowledge Hub</span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2">Latest Articles & Guides</h2>
              </div>
              <Link to="/news" className="flex items-center gap-2 text-blue-600 font-bold text-sm hover:text-blue-800 transition">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOGS.map((blog) => (
                <motion.div
                  key={blog.title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">{blog.tag}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-slate-400 text-xs mb-3">
                      <span>{blog.date}</span>
                      <span>·</span>
                      <span>{blog.mins}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug mb-2 group-hover:text-blue-700 transition-colors">{blog.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{blog.desc}</p>
                    <div className="flex items-center gap-1 text-blue-600 text-xs font-bold mt-4 group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════
          APP DOWNLOAD
      ════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
            <Section className="flex-1">
              <motion.div variants={fadeUp}>
                <span className="text-blue-400 font-bold text-sm uppercase tracking-widest">Mobile App</span>
                <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-4">
                  Search Properties<br />On The Go
                </h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  Download the EstateHub app and browse verified properties, connect with agents, and book visits from anywhere in Pakistan.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="flex items-center gap-3 px-6 py-3.5 bg-white rounded-2xl text-slate-900 font-bold hover:bg-slate-100 transition-all">
                    <Play className="h-5 w-5 fill-current" />
                    <div className="text-left">
                      <p className="text-[10px] text-slate-500 font-medium">Get it on</p>
                      <p className="text-sm font-black">Google Play</p>
                    </div>
                  </button>
                  <button className="flex items-center gap-3 px-6 py-3.5 bg-white rounded-2xl text-slate-900 font-bold hover:bg-slate-100 transition-all">
                    <Smartphone className="h-5 w-5" />
                    <div className="text-left">
                      <p className="text-[10px] text-slate-500 font-medium">Download on the</p>
                      <p className="text-sm font-black">App Store</p>
                    </div>
                  </button>
                </div>
                <div className="flex items-center gap-6 mt-8">
                  {[{ val: '4.8', label: 'App Store Rating' }, { val: '500K+', label: 'Downloads' }, { val: '4.9', label: 'Play Store Rating' }].map(s => (
                    <div key={s.label}>
                      <p className="text-white font-black text-xl">{s.val}</p>
                      <p className="text-slate-500 text-xs">{s.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Section>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1 flex justify-center"
            >
              <div className="relative">
                <div className="w-64 h-[500px] bg-gradient-to-b from-slate-700 to-slate-900 rounded-[3rem] border-4 border-slate-600 shadow-2xl overflow-hidden flex flex-col">
                  <div className="bg-slate-800 h-8 flex items-center justify-center">
                    <div className="w-20 h-1.5 bg-slate-600 rounded-full" />
                  </div>
                  <div className="flex-1 bg-white overflow-hidden">
                    <div className="bg-blue-600 p-4">
                      <p className="text-white text-xs font-bold">EstateHub</p>
                      <p className="text-blue-200 text-[10px]">Pakistan's #1 Property App</p>
                    </div>
                    <div className="p-3 space-y-2">
                      {[
                        { img: PROPERTY_IMGS[0], title: 'Modern Villa • DHA', price: '2.4 Cr' },
                        { img: PROPERTY_IMGS[1], title: 'Apartment • Bahria', price: '85 Lac' },
                        { img: PROPERTY_IMGS[2], title: 'Plot • F-7 Islamabad', price: '3.1 Cr' },
                      ].map((p, i) => (
                        <div key={i} className="flex gap-2 p-2 bg-slate-50 rounded-xl">
                          <img src={p.img} alt={p.title} className="h-12 w-12 rounded-lg object-cover shrink-0" />
                          <div>
                            <p className="text-[10px] font-bold text-slate-800">{p.title}</p>
                            <p className="text-[10px] text-blue-600 font-black mt-0.5">{p.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Decorative dot */}
                <div className="absolute -top-4 -right-4 h-16 w-16 bg-blue-500 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30">
                  <BadgeCheck className="h-8 w-8 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CTA SECTION
      ════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent)]" />
        <Section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center relative z-10">
          <motion.div variants={fadeUp}>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-5 leading-tight">
              Ready To Find Your<br />Next Property?
            </h2>
            <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto">
              Join over 10,000 happy clients who found their perfect home through EstateHub
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => navigate('/search')}
                className="px-8 py-4 bg-white text-blue-700 font-black rounded-2xl hover:bg-blue-50 transition-all shadow-xl hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2"
              >
                <Search className="h-5 w-5" /> Browse Properties
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-4 bg-white/10 backdrop-blur border border-white/30 text-white font-black rounded-2xl hover:bg-white/20 transition-all flex items-center gap-2"
              >
                <ArrowUpRight className="h-5 w-5" /> Post Your Property
              </button>
            </div>
          </motion.div>
        </Section>
      </section>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg">E</div>
                <span className="font-black text-xl text-white">Estate<span className="text-blue-400">Hub</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
                Pakistan's most trusted real estate marketplace. Connecting buyers, sellers, and agents with verified properties across 50+ cities.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { Icon: Facebook, href: '#' },
                  { Icon: Instagram, href: '#' },
                  { Icon: Linkedin, href: '#' },
                  { Icon: Youtube, href: '#' },
                  { Icon: Twitter, href: '#' },
                ].map(({ Icon, href }) => (
                  <a key={href + Icon.name} href={href} className="h-9 w-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-all">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: 'Company',
                links: [
                  { label: 'About Us', href: '#' },
                  { label: 'Careers', href: '#' },
                  { label: 'Press', href: '#' },
                  { label: 'Contact', href: '#' },
                ],
              },
              {
                title: 'Properties',
                links: [
                  { label: 'Buy Property', href: '/search?purpose=SALE' },
                  { label: 'Rent Property', href: '/search?purpose=RENT' },
                  { label: 'New Projects', href: '#' },
                  { label: 'Post Property', href: '/register' },
                ],
              },
              {
                title: 'Support',
                links: [
                  { label: 'Help Center', href: '/help' },
                  { label: 'Privacy Policy', href: '#' },
                  { label: 'Terms of Service', href: '#' },
                  { label: 'Cookie Policy', href: '#' },
                ],
              },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-white font-bold mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link.label}>
                      <Link to={link.href} className="text-slate-400 text-sm hover:text-white transition-colors">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">© 2024 EstateHub. All rights reserved. SECP Registered.</p>
            <div className="flex items-center gap-2">
              <span className="text-slate-500 text-xs">🇵🇰 Made in Pakistan</span>
              <span className="text-slate-700">·</span>
              <span className="text-slate-500 text-xs">Serving since 2020</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
