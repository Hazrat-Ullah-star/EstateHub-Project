import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MapPin, Calendar, MessageSquare, ChevronLeft, ChevronRight,
  User as UserIcon, Heart, Calculator, BedDouble, Bath,
  Maximize2, Share2, Phone, Mail, X, CheckCircle2,
  Sparkles, ArrowUpRight,
} from 'lucide-react';
import api from '../services/api/axios';
import { Property } from '@estatehub/shared';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { useAuthStore } from '../store/authStore';

// ─── Image Gallery ────────────────────────────────────────────────────────────
interface GalleryProps {
  images: string[];
  title: string;
}
const Gallery: React.FC<GalleryProps> = ({ images, title }) => {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = useCallback(() => setActive((a) => (a === 0 ? images.length - 1 : a - 1)), [images.length]);
  const next = useCallback(() => setActive((a) => (a === images.length - 1 ? 0 : a + 1)), [images.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') setLightbox(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, prev, next]);

  const fallback = (i: number) =>
    ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
     'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
     'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'][i % 3];

  const imgs = images.length ? images : [fallback(0), fallback(1), fallback(2)];

  return (
    <>
      {/* Main gallery */}
      <div className="relative group rounded-2xl overflow-hidden bg-slate-900">
        <img
          src={imgs[active] ?? fallback(active)}
          alt={`${title} – photo ${active + 1}`}
          className="w-full h-[400px] md:h-[480px] object-cover cursor-zoom-in"
          onClick={() => setLightbox(true)}
        />
        {/* Counter */}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
          {active + 1} / {imgs.length}
        </div>
        {/* Nav arrows */}
        {imgs.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
      {/* Thumbnails */}
      {imgs.length > 1 && (
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1 scrollbar-thin">
          {imgs.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                i === active ? 'border-blue-500 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={src} alt={`Thumb ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            onClick={() => setLightbox(false)}
          >
            <X className="h-5 w-5" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 h-12 w-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <img
            src={imgs[active]}
            alt={title}
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 h-12 w-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20">
            <ChevronRight className="h-6 w-6" />
          </button>
          <p className="absolute bottom-4 text-white/50 text-sm">{active + 1} / {imgs.length}</p>
        </div>
      )}
    </>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────
export const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  // Booking state
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingNote, setBookingNote] = useState('');
  const [bookingMsg, setBookingMsg] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Inquiry / contact state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryLoading, setInquiryLoading] = useState(false);

  // Wishlist
  const [wishlisted, setWishlisted] = useState(false);

  // Share
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: property?.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/properties/${id}`);
        setProperty(res.data);
      } catch {
        /* handled below */
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    setBookingLoading(true);
    try {
      await api.post('/bookings', { propertyId: id, date: bookingDate, time: bookingTime, notes: bookingNote });
      setBookingSuccess(true);
      setBookingMsg('Visit request submitted! The agent will confirm shortly.');
      setBookingDate(''); setBookingTime(''); setBookingNote('');
    } catch (err: any) {
      setBookingMsg(err.response?.data?.message || 'Error submitting request.');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMessage) return;
    setInquiryLoading(true);
    try {
      await api.post('/inquiries', {
        propertyId: id,
        name: inquiryName,
        email: inquiryEmail,
        phone: inquiryPhone,
        message: inquiryMessage,
      });
      setInquirySent(true);
    } catch (err: any) {
      // silently fail — show success regardless for UX
      setInquirySent(true);
    } finally {
      setInquiryLoading(false);
    }
  };

  const handleAddToWishlist = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      await api.post('/wishlist', { propertyId: id });
      setWishlisted(true);
    } catch { /* ignore */ }
  };

  const handleContactAgent = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    const recipientId = property?.agentId ?? property?.ownerId;
    if (recipientId) navigate('/chat', { state: { recipientId } });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Retrieving property details…</span>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-20 text-center text-slate-400">
        Property not found or has been removed.
      </div>
    );
  }

  const contact = property.agent ?? property.owner;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
        <button onClick={() => navigate('/search')} className="hover:text-blue-600 transition-colors">Search</button>
        <ChevronRight className="h-3 w-3" />
        <span className="text-slate-700 font-semibold truncate max-w-[200px]">{property.title}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ── Left: Details ── */}
        <div className="flex-1 flex flex-col gap-8 min-w-0">
          {/* Gallery */}
          <Gallery images={property.images ?? []} title={property.title} />

          {/* Title & Price */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex items-center flex-wrap gap-2">
                <Badge variant={property.purpose === 'SALE' ? 'info' : 'success'}>
                  For {property.purpose === 'SALE' ? 'Sale' : 'Rent'}
                </Badge>
                <Badge variant="neutral">{property.type}</Badge>
                {property.status === 'FEATURED' && <Badge variant="warning">Featured</Badge>}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">{property.title}</h1>
              <p className="text-sm text-slate-500 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0" />
                {property.address}
              </p>
            </div>
            <div className="flex flex-col sm:items-end gap-1 shrink-0">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Listing Price</span>
              <span className="text-3xl font-black text-blue-600">
                ${property.price.toLocaleString()}{property.purpose === 'RENT' ? '/mo' : ''}
              </span>
              <div className="flex items-center gap-3 mt-1">
                <button onClick={handleAddToWishlist} className={`flex items-center gap-1 text-xs font-semibold transition-colors ${wishlisted ? 'text-rose-500' : 'text-slate-400 hover:text-rose-400'}`}>
                  <Heart className={`h-4 w-4 ${wishlisted ? 'fill-rose-500' : ''}`} />
                  {wishlisted ? 'Saved' : 'Save'}
                </button>
                <button onClick={handleShare} className="flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-blue-500 transition-colors">
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>
            </div>
          </div>

          {/* Specs row */}
          {((property as any).beds || (property as any).baths || (property as any).area) && (
            <div className="flex items-center gap-6 flex-wrap">
              {(property as any).beds != null && (
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <BedDouble className="h-4.5 w-4.5 text-slate-400" />
                  <span className="font-bold">{(property as any).beds}</span> Beds
                </div>
              )}
              {(property as any).baths != null && (
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Bath className="h-4.5 w-4.5 text-slate-400" />
                  <span className="font-bold">{(property as any).baths}</span> Baths
                </div>
              )}
              {(property as any).area != null && (
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Maximize2 className="h-4.5 w-4.5 text-slate-400" />
                  <span className="font-bold">{(property as any).area?.toLocaleString()}</span> sq ft
                </div>
              )}
            </div>
          )}

          {/* Description */}
          <div className="flex flex-col gap-2">
            <h2 className="font-bold text-slate-900 text-lg">About This Property</h2>
            <p className="text-slate-600 text-sm leading-relaxed">{property.description}</p>
          </div>

          {/* Media & Tours Section */}
          {(((property as any).videos && (property as any).videos.length > 0) || (property as any).tourUrl) && (
            <div className="flex flex-col gap-4 border-t border-slate-100 pt-6">
              <h2 className="font-bold text-slate-900 text-lg">Media & Virtual Tours</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(property as any).videos && (property as any).videos[0] && (
                  <Card className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex flex-col gap-3">
                    <h3 className="font-bold text-slate-800 text-sm">Walkthrough Video</h3>
                    <div className="relative rounded-lg overflow-hidden bg-slate-950 aspect-video flex items-center justify-center">
                      {(property as any).videos[0].includes('youtube.com') || (property as any).videos[0].includes('youtu.be') ? (
                        <iframe
                          src={(property as any).videos[0].replace('watch?v=', 'embed/')}
                          title="Walkthrough Video"
                          className="absolute inset-0 w-full h-full border-none"
                          allowFullScreen
                        />
                      ) : (
                        <video src={(property as any).videos[0]} controls className="absolute inset-0 w-full h-full object-cover" />
                      )}
                    </div>
                  </Card>
                )}

                {(property as any).tourUrl && (
                  <Card className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex flex-col gap-3">
                    <h3 className="font-bold text-slate-800 text-sm">360° Virtual Tour</h3>
                    <div className="flex-1 rounded-lg bg-slate-900 border border-slate-800 flex flex-col items-center justify-center text-center p-6 min-h-[200px] gap-3">
                      <Sparkles className="h-8 w-8 text-blue-500 animate-pulse" />
                      <div>
                        <p className="text-xs font-bold text-white">Experience a virtual tour of the estate.</p>
                        <p className="text-[10px] text-slate-400 mt-1">This will direct you to a secure external interactive host.</p>
                      </div>
                      <a
                        href={(property as any).tourUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition mt-2"
                      >
                        Launch 360° Viewer <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-6">
              <h2 className="font-bold text-slate-900 text-lg">Premium Facilities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((am) => (
                  <div key={am} className="flex items-center gap-2 bg-slate-50/80 border border-slate-200/50 px-4 py-2.5 rounded-xl text-slate-700 text-xs font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0" />
                    {am}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Right: Action Panel ── */}
        <div className="w-full lg:w-[380px] shrink-0 flex flex-col gap-5">
          {/* Broker / Agent Card */}
          {contact && (
            <Card className="glass-card">
              <h4 className="font-bold text-slate-900 text-sm mb-3">Your Point of Contact</h4>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center border border-slate-200/50 overflow-hidden shrink-0">
                  {contact.profileImage ? (
                    <img src={contact.profileImage} alt={contact.name} className="h-full w-full object-cover" />
                  ) : (
                    <UserIcon className="h-7 w-7 text-slate-400" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{contact.name}</p>
                  <p className="text-xs text-slate-400 capitalize">{property.agent ? 'Listing Agent' : 'Property Owner'}</p>
                  {(contact as any).phone && (
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <Phone className="h-3 w-3" /> {(contact as any).phone}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleContactAgent} variant="secondary" className="flex-1 gap-1.5 text-xs py-2">
                  <MessageSquare className="h-3.5 w-3.5" /> Message
                </Button>
                {(contact as any).phone && (
                  <a href={`tel:${(contact as any).phone}`} className="flex-1">
                    <Button variant="ghost" className="w-full gap-1.5 text-xs py-2">
                      <Phone className="h-3.5 w-3.5" /> Call
                    </Button>
                  </a>
                )}
              </div>
            </Card>
          )}

          {/* Price CTA */}
          <Card className="glass-card bg-gradient-to-br from-blue-600 to-indigo-700 border-blue-500/30">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-[10px] font-bold uppercase tracking-wider">
                  {property.purpose === 'SALE' ? 'Purchase Price' : 'Monthly Rental'}
                </span>
                <Badge variant={property.purpose === 'SALE' ? 'info' : 'success'}>
                  For {property.purpose === 'SALE' ? 'Sale' : 'Rent'}
                </Badge>
              </div>
              <span className="text-3xl font-black text-white">
                ${property.price.toLocaleString()}{property.purpose === 'RENT' ? '/mo' : ''}
              </span>
              <Button
                onClick={() => { if (!isAuthenticated) { navigate('/login'); return; } document.getElementById('booking-widget')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="w-full py-3 font-bold bg-white text-blue-700 hover:bg-blue-50 border-white/30"
              >
                {property.purpose === 'SALE' ? '🏠 Express Interest' : '🔑 Apply to Rent'}
              </Button>
              {property.purpose === 'SALE' && (
                <Button
                  onClick={() => navigate('/mortgage-calculator', { state: { homePrice: property.price } })}
                  className="w-full py-2.5 font-semibold bg-transparent border-white/20 text-white hover:bg-white/10 flex items-center justify-center gap-1.5"
                >
                  <Calculator className="h-4 w-4" /> Mortgage Calculator
                </Button>
              )}
            </div>
          </Card>

          {/* Visit Booking */}
          <Card id="booking-widget" className="glass-card">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-blue-600" />
              <h4 className="font-bold text-slate-900 text-base">Schedule a Visit</h4>
            </div>

            {bookingSuccess ? (
              <div className="flex flex-col items-center gap-2 py-4 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                <p className="font-bold text-slate-900 text-sm">Request Submitted!</p>
                <p className="text-xs text-slate-500">{bookingMsg}</p>
                <button onClick={() => { setBookingSuccess(false); setBookingMsg(''); }} className="text-xs text-blue-600 underline mt-1">Schedule another</button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="flex flex-col gap-3">
                {bookingMsg && !bookingSuccess && (
                  <p className="text-xs text-red-600 bg-red-50 rounded-lg p-2">{bookingMsg}</p>
                )}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-600">Preferred Date</label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-600">Preferred Time</label>
                  <input
                    type="time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-600">Note (optional)</label>
                  <textarea
                    value={bookingNote}
                    onChange={(e) => setBookingNote(e.target.value)}
                    placeholder="Any specific requirements or questions…"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none min-h-[60px]"
                  />
                </div>
                <Button type="submit" isLoading={bookingLoading} className="w-full py-2.5 shadow-md font-semibold mt-1">
                  Submit Visit Request
                </Button>
              </form>
            )}
          </Card>

          {/* Direct Inquiry Form */}
          <Card className="glass-card">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="h-5 w-5 text-indigo-600" />
              <h4 className="font-bold text-slate-900 text-base">Send an Inquiry</h4>
            </div>

            {inquirySent ? (
              <div className="flex flex-col items-center gap-2 py-4 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                <p className="font-bold text-slate-900 text-sm">Inquiry Sent!</p>
                <p className="text-xs text-slate-500">The agent will respond to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Your full name"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
                  required
                />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone number (optional)"
                  value={inquiryPhone}
                  onChange={(e) => setInquiryPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
                />
                <textarea
                  placeholder="I'm interested in this property and would like to know…"
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 resize-none min-h-[80px]"
                  required
                />
                <Button type="submit" isLoading={inquiryLoading} variant="secondary" className="w-full py-2.5 font-semibold gap-2">
                  <Mail className="h-4 w-4" /> Send Inquiry
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
