import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  MapPin, Grid, List, SlidersHorizontal, Check, X, Heart,
  Search as SearchIcon, BedDouble, Bath, Maximize2, Star,
  ChevronLeft, ChevronRight, ArrowUpDown, RotateCcw,
} from 'lucide-react';
import api from '../services/api/axios';
import { Property } from '@estatehub/shared';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';

// ── Constants ─────────────────────────────────────────────────────────────────
const PROPERTY_TYPES = ['Apartment', 'Villa', 'Townhouse', 'Condo', 'Land Plot', 'House', 'Office', 'Farm House'];
const AMENITY_OPTIONS = ['Pool', 'Gym', 'Parking', 'Garden', 'Security', 'Elevator', 'Balcony', 'Fireplace', 'Pet Friendly'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
];
const PAGE_SIZE = 12;

// ── Helpers ───────────────────────────────────────────────────────────────────
const fallbackImg = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600';

function formatPrice(p: Property): string {
  return p.purpose === 'RENT'
    ? `$${p.price.toLocaleString()}/mo`
    : `$${p.price.toLocaleString()}`;
}

// ── Active filter chip ────────────────────────────────────────────────────────
interface ChipProps { label: string; onRemove: () => void; }
const FilterChip: React.FC<ChipProps> = ({ label, onRemove }) => (
  <span className="inline-flex items-center gap-1 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
    {label}
    <button onClick={onRemove} className="hover:text-red-500 transition-colors ml-0.5" aria-label={`Remove ${label} filter`}>
      <X className="h-3 w-3" />
    </button>
  </span>
);

// ── Property card: grid view ──────────────────────────────────────────────────
interface PropCardProps {
  prop: Property;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onNavigate: (id: string) => void;
}
const GridCard: React.FC<PropCardProps> = ({ prop, compareIds, onToggleCompare, onNavigate }) => (
  <Card padded={false} hoverable className="overflow-hidden flex flex-col relative group">
    {/* Image */}
    <div className="h-48 w-full relative overflow-hidden bg-slate-100">
      <img
        src={prop.images?.[0] || fallbackImg}
        alt={prop.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        onClick={() => onNavigate(prop.id)}
      />
      <div className="absolute top-3 left-3 flex gap-1.5">
        <Badge variant={prop.purpose === 'SALE' ? 'info' : 'success'}>
          {prop.purpose === 'SALE' ? 'For Sale' : 'For Rent'}
        </Badge>
        {(prop as any).featured && <Badge variant="warning">Featured</Badge>}
      </div>
      {/* Compare toggle */}
      <button
        onClick={(e) => { e.stopPropagation(); onToggleCompare(prop.id); }}
        className={`absolute top-3 right-3 h-7 w-7 rounded-lg border flex items-center justify-center transition backdrop-blur-md ${
          compareIds.includes(prop.id)
            ? 'bg-blue-600 border-blue-600 text-white'
            : 'bg-white/80 border-slate-200 text-slate-500 hover:bg-white'
        }`}
        title="Compare"
      >
        <Check className="h-4 w-4" />
      </button>
      {/* Wishlist */}
      <button
        onClick={(e) => { e.stopPropagation(); api.post('/wishlist', { propertyId: prop.id }).catch(() => {}); }}
        className="absolute bottom-3 right-3 h-7 w-7 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition backdrop-blur-md opacity-0 group-hover:opacity-100"
        title="Save to Wishlist"
      >
        <Heart className="h-3.5 w-3.5 text-slate-400 hover:text-rose-500 transition-colors" />
      </button>
    </div>

    {/* Details */}
    <div className="p-4 flex-1 flex flex-col justify-between gap-3 cursor-pointer" onClick={() => onNavigate(prop.id)}>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">{prop.type}</span>
        <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-1">{prop.title}</h3>
        <p className="text-xs text-slate-400 flex items-center gap-1 truncate">
          <MapPin className="h-3.5 w-3.5 text-slate-300 shrink-0" /> {prop.address}
        </p>
      </div>

      {/* Specs row */}
      {((prop as any).beds || (prop as any).baths || (prop as any).area) && (
        <div className="flex items-center gap-3 text-xs text-slate-500">
          {(prop as any).beds != null && (
            <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" /> {(prop as any).beds} Beds</span>
          )}
          {(prop as any).baths != null && (
            <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {(prop as any).baths} Baths</span>
          )}
          {(prop as any).area != null && (
            <span className="flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5" /> {(prop as any).area?.toLocaleString()} ft²</span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-base font-extrabold text-blue-600">{formatPrice(prop)}</span>
        <span className="text-xs font-semibold text-blue-500 hover:underline">View →</span>
      </div>
    </div>
  </Card>
);

// ── Property card: list view ──────────────────────────────────────────────────
const ListCard: React.FC<PropCardProps> = ({ prop, compareIds, onToggleCompare, onNavigate }) => (
  <div
    className="flex gap-4 bg-white border border-slate-200/60 rounded-xl overflow-hidden hover:shadow-md hover:border-slate-300 transition-all cursor-pointer group"
    onClick={() => onNavigate(prop.id)}
  >
    <div className="relative w-40 sm:w-48 shrink-0 bg-slate-100 overflow-hidden">
      <img
        src={prop.images?.[0] || fallbackImg}
        alt={prop.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <button
        onClick={(e) => { e.stopPropagation(); onToggleCompare(prop.id); }}
        className={`absolute top-2 right-2 h-6 w-6 rounded border flex items-center justify-center transition backdrop-blur-md ${
          compareIds.includes(prop.id) ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white/80 border-slate-200 text-slate-400 hover:bg-white'
        }`}
      >
        <Check className="h-3 w-3" />
      </button>
    </div>
    <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant={prop.purpose === 'SALE' ? 'info' : 'success'}>
            {prop.purpose === 'SALE' ? 'For Sale' : 'For Rent'}
          </Badge>
          <span className="text-[10px] font-bold text-slate-400 uppercase">{prop.type}</span>
        </div>
        <h3 className="font-bold text-slate-900 text-sm leading-tight line-clamp-1">{prop.title}</h3>
        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5 truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0" /> {prop.address}
        </p>
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-4 text-xs text-slate-500">
          {(prop as any).beds != null && <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" /> {(prop as any).beds}</span>}
          {(prop as any).baths != null && <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {(prop as any).baths}</span>}
          {(prop as any).area != null && <span className="flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5" /> {(prop as any).area?.toLocaleString()} ft²</span>}
        </div>
        <span className="font-extrabold text-blue-600 text-base">{formatPrice(prop)}</span>
      </div>
    </div>
  </div>
);

// ── Compare Modal ─────────────────────────────────────────────────────────────
interface CompareModalProps {
  properties: Property[];
  onClose: () => void;
  onNavigate: (id: string) => void;
}
const CompareModal: React.FC<CompareModalProps> = ({ properties, onClose, onNavigate }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
    <div className="relative z-10 w-full max-w-5xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-slate-100">
        <h3 className="text-lg font-bold text-slate-900">Compare Properties ({properties.length})</h3>
        <button onClick={onClose} className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors">
          <X className="h-4 w-4 text-slate-500" />
        </button>
      </div>
      <div className="overflow-auto p-5">
        <div className={`grid gap-6 divide-x divide-slate-100`} style={{ gridTemplateColumns: `repeat(${properties.length}, minmax(0, 1fr))` }}>
          {properties.map((p, idx) => (
            <div key={p.id} className={`flex flex-col gap-4 ${idx > 0 ? 'pl-6' : ''}`}>
              <img src={p.images?.[0] || fallbackImg} alt={p.title} className="h-36 w-full object-cover rounded-xl" />
              <div>
                <p className="font-bold text-slate-900 text-sm leading-tight">{p.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{p.type}</p>
                <p className="font-black text-blue-600 text-base mt-1">{formatPrice(p)}</p>
              </div>
              <div className="flex flex-col gap-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Address</span>
                  <span className="font-semibold text-right max-w-[60%]">{p.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Purpose</span>
                  <Badge variant={p.purpose === 'SALE' ? 'info' : 'success'} >{p.purpose}</Badge>
                </div>
                {(p as any).beds != null && (
                  <div className="flex justify-between"><span className="text-slate-400">Beds</span><span className="font-semibold">{(p as any).beds}</span></div>
                )}
                {(p as any).baths != null && (
                  <div className="flex justify-between"><span className="text-slate-400">Baths</span><span className="font-semibold">{(p as any).baths}</span></div>
                )}
                {(p as any).area != null && (
                  <div className="flex justify-between"><span className="text-slate-400">Area</span><span className="font-semibold">{(p as any).area?.toLocaleString()} ft²</span></div>
                )}
                <div>
                  <span className="text-slate-400">Amenities</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {(p.amenities || []).map((am) => (
                      <span key={am} className="bg-slate-100 px-2 py-0.5 rounded-full text-[10px] font-semibold">{am}</span>
                    ))}
                  </div>
                </div>
              </div>
              <Button onClick={() => onNavigate(p.id)} className="w-full text-xs py-2">View Details</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ── Main Search Page ──────────────────────────────────────────────────────────
export const Search: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // ── Filter state ──
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [purpose, setPurpose] = useState(searchParams.get('purpose') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [minBeds, setMinBeds] = useState(searchParams.get('minBeds') || '');
  const [minBaths, setMinBaths] = useState(searchParams.get('minBaths') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [amenities, setAmenities] = useState<string[]>(
    searchParams.get('amenities') ? searchParams.get('amenities')!.split(',') : []
  );
  const [featured, setFeatured] = useState(searchParams.get('featured') === 'true');

  // ── UI state ──
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState('newest');
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // ── Fetch ──
  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (purpose) params.purpose = purpose;
      if (type) params.type = type;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      if (minBeds) params.bedrooms = minBeds;
      if (minBaths) params.bathrooms = minBaths;
      if (city) params.city = city;
      if (amenities.length) params.amenities = amenities.join(',');
      if (featured) params.featured = 'true';

      const res = await api.get('/properties', { params });
      let data: Property[] = res.data;

      // Client-side sort
      if (sort === 'price_asc') data = [...data].sort((a, b) => a.price - b.price);
      else if (sort === 'price_desc') data = [...data].sort((a, b) => b.price - a.price);

      setProperties(data);
      setPage(1);
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, [search, purpose, type, minPrice, maxPrice, minBeds, minBaths, city, amenities, featured, sort]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  // ── Sync URL params on apply ──
  const handleApplyFilters = (e?: React.FormEvent) => {
    e?.preventDefault();
    const p: Record<string, string> = {};
    if (search) p.search = search;
    if (purpose) p.purpose = purpose;
    if (type) p.type = type;
    if (minPrice) p.minPrice = minPrice;
    if (maxPrice) p.maxPrice = maxPrice;
    if (minBeds) p.minBeds = minBeds;
    if (minBaths) p.minBaths = minBaths;
    if (city) p.city = city;
    if (amenities.length) p.amenities = amenities.join(',');
    if (featured) p.featured = 'true';
    setSearchParams(p);
    setMobileFiltersOpen(false);
  };

  const handleResetFilters = () => {
    setSearch(''); setPurpose(''); setType(''); setMinPrice(''); setMaxPrice('');
    setMinBeds(''); setMinBaths(''); setCity(''); setAmenities([]); setFeatured(false);
    setSearchParams({});
  };

  const toggleAmenity = (a: string) => {
    setAmenities((prev) => prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]);
  };

  const handleToggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter((c) => c !== id));
    } else {
      if (compareIds.length >= 3) { alert('Maximum 3 properties can be compared.'); return; }
      setCompareIds([...compareIds, id]);
    }
  };

  // ── Pagination ──
  const totalPages = Math.ceil(properties.length / PAGE_SIZE);
  const paginated = properties.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const compareList = properties.filter((p) => compareIds.includes(p.id));

  // ── Active filters for chips ──
  const activeFilters: { label: string; clear: () => void }[] = [
    ...(search ? [{ label: `"${search}"`, clear: () => setSearch('') }] : []),
    ...(purpose ? [{ label: purpose === 'SALE' ? 'For Sale' : 'For Rent', clear: () => setPurpose('') }] : []),
    ...(type ? [{ label: type, clear: () => setType('') }] : []),
    ...(city ? [{ label: `City: ${city}`, clear: () => setCity('') }] : []),
    ...(minPrice ? [{ label: `Min $${Number(minPrice).toLocaleString()}`, clear: () => setMinPrice('') }] : []),
    ...(maxPrice ? [{ label: `Max $${Number(maxPrice).toLocaleString()}`, clear: () => setMaxPrice('') }] : []),
    ...(minBeds ? [{ label: `${minBeds}+ Beds`, clear: () => setMinBeds('') }] : []),
    ...(minBaths ? [{ label: `${minBaths}+ Baths`, clear: () => setMinBaths('') }] : []),
    ...(featured ? [{ label: 'Featured Only', clear: () => setFeatured(false) }] : []),
    ...amenities.map((a) => ({ label: a, clear: () => toggleAmenity(a) })),
  ];

  // ── Filter panel (shared between sidebar & mobile drawer) ──
  const FilterPanel = () => (
    <form onSubmit={handleApplyFilters} className="flex flex-col gap-5">
      {/* Keyword */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Keyword</label>
        <div className="relative flex items-center">
          <SearchIcon className="absolute left-3 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            placeholder="e.g. glass villa, pool..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Purpose */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Listing Purpose</label>
        <div className="grid grid-cols-3 gap-1.5">
          {[{ v: '', l: 'All' }, { v: 'SALE', l: 'For Sale' }, { v: 'RENT', l: 'For Rent' }].map(({ v, l }) => (
            <button
              key={v}
              type="button"
              onClick={() => setPurpose(v)}
              className={`py-2 rounded-lg text-xs font-semibold border transition-all ${
                purpose === v
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Property Type</label>
        <select
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All Types</option>
          {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* City */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">City / Area</label>
        <input
          type="text"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          placeholder="Dubai, Karachi..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      {/* Price Range */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Price Range (USD)</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {/* Beds / Baths */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Rooms</label>
        <div className="grid grid-cols-2 gap-2">
          <div className="relative flex items-center">
            <BedDouble className="absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={minBeds}
              onChange={(e) => setMinBeds(e.target.value)}
            >
              <option value="">Any Beds</option>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+ Beds</option>)}
            </select>
          </div>
          <div className="relative flex items-center">
            <Bath className="absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={minBaths}
              onChange={(e) => setMinBaths(e.target.value)}
            >
              <option value="">Any Baths</option>
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+ Baths</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Amenities */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Amenities</label>
        <div className="flex flex-wrap gap-1.5">
          {AMENITY_OPTIONS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => toggleAmenity(a)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                amenities.includes(a)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Featured toggle */}
      <label className="flex items-center gap-2 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="peer appearance-none w-4 h-4 border border-slate-300 rounded bg-white checked:bg-blue-600 checked:border-blue-600 focus:outline-none transition-all cursor-pointer"
          />
          <span className="material-symbols-outlined text-[12px] text-white absolute opacity-0 peer-checked:opacity-100 pointer-events-none" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
        </div>
        <span className="text-xs font-semibold text-slate-600 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 text-amber-400" /> Featured listings only
        </span>
      </label>

      {/* Actions */}
      <div className="flex gap-2 pt-1 border-t border-slate-100">
        <Button type="submit" className="flex-1 font-semibold text-xs py-2.5">
          Apply Filters
        </Button>
        <button
          type="button"
          onClick={handleResetFilters}
          className="px-3 py-2.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors flex items-center gap-1 text-xs font-semibold"
          title="Reset all filters"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </form>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full animate-fade-in">
      {/* ── Hero search bar ── */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 mb-7 flex flex-col sm:flex-row gap-3 items-center shadow-lg">
        <div className="flex-1 relative flex items-center w-full">
          <SearchIcon className="absolute left-4 h-5 w-5 text-white/70" />
          <input
            type="text"
            className="w-full bg-white/15 backdrop-blur-sm text-white placeholder:text-white/60 rounded-xl pl-11 pr-4 py-3 text-sm font-medium focus:outline-none focus:bg-white/25 border border-white/20 transition-all"
            placeholder="Search by title, address, description…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApplyFilters()}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <select
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="flex-1 sm:flex-none bg-white/15 backdrop-blur-sm text-white rounded-xl px-3 py-3 text-sm font-semibold border border-white/20 focus:outline-none focus:bg-white/25 transition-all"
          >
            <option value="" className="text-slate-900">All</option>
            <option value="SALE" className="text-slate-900">For Sale</option>
            <option value="RENT" className="text-slate-900">For Rent</option>
          </select>
          <Button
            onClick={() => handleApplyFilters()}
            className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-5 border-white/30"
          >
            Search
          </Button>
        </div>
      </div>

      <div className="flex gap-7">
        {/* ── Sidebar filters ── */}
        <aside className="hidden lg:block w-[280px] shrink-0">
          <Card className="glass-card sticky top-4">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-blue-600" />
                <h3 className="font-bold text-slate-900 text-sm">Filters</h3>
                {activeFilters.length > 0 && (
                  <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-tight">{activeFilters.length}</span>
                )}
              </div>
            </div>
            <FilterPanel />
          </Card>
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 flex flex-col gap-5 min-w-0">
          {/* Results bar */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-blue-300 transition-colors"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters {activeFilters.length > 0 && <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{activeFilters.length}</span>}
                </button>
                <h2 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                  <span>{loading ? '—' : properties.length.toLocaleString()} listings</span>
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {/* Sort */}
                <div className="relative flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                  >
                    {SORT_OPTIONS.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                {/* View toggle */}
                <div className="flex rounded-lg border border-slate-200 overflow-hidden bg-white">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                    title="Grid view"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-600'}`}
                    title="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                {/* Compare button */}
                {compareIds.length > 0 && (
                  <Button
                    onClick={() => setShowCompareModal(true)}
                    variant="secondary"
                    className="px-3 py-2 text-xs font-bold"
                  >
                    Compare ({compareIds.length})
                  </Button>
                )}
              </div>
            </div>

            {/* Active filter chips */}
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap gap-2 items-center">
                {activeFilters.map((f) => (
                  <FilterChip key={f.label} label={f.label} onRemove={f.clear} />
                ))}
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-slate-400 hover:text-red-500 font-semibold transition-colors flex items-center gap-1"
                >
                  <RotateCcw className="h-3 w-3" /> Clear all
                </button>
              </div>
            )}
          </div>

          {/* Results */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-3">
              <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="text-sm text-slate-500 font-medium">Searching listings…</span>
            </div>
          ) : paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
              <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center">
                <SearchIcon className="h-8 w-8 text-slate-300" />
              </div>
              <div>
                <p className="font-bold text-slate-700 text-lg">No listings found</p>
                <p className="text-slate-400 text-sm mt-1">Try broadening your filters or searching a different keyword.</p>
              </div>
              <Button onClick={handleResetFilters} variant="secondary" className="mt-2">
                <RotateCcw className="h-4 w-4" /> Reset Filters
              </Button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {paginated.map((prop) => (
                <GridCard
                  key={prop.id}
                  prop={prop}
                  compareIds={compareIds}
                  onToggleCompare={handleToggleCompare}
                  onNavigate={(id) => navigate(`/properties/${id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {paginated.map((prop) => (
                <ListCard
                  key={prop.id}
                  prop={prop}
                  compareIds={compareIds}
                  onToggleCompare={handleToggleCompare}
                  onNavigate={(id) => navigate(`/properties/${id}`)}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4 border-t border-slate-100 mt-4">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-300 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= 2)
                .reduce<(number | '...')[]>((acc, n, idx, arr) => {
                  if (idx > 0 && n - (arr[idx - 1] as number) > 1) acc.push('...');
                  acc.push(n);
                  return acc;
                }, [])
                .map((item, idx) =>
                  item === '...' ? (
                    <span key={`ellipsis-${idx}`} className="text-slate-400 text-sm px-1">…</span>
                  ) : (
                    <button
                      key={item}
                      onClick={() => setPage(item as number)}
                      className={`h-9 min-w-[36px] px-2 rounded-lg border text-sm font-semibold transition-all ${
                        page === item
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                          : 'border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-300 hover:text-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-slate-400 ml-2">
                Page {page} of {totalPages} · {properties.length} total
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile filters drawer ── */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-blue-600" />
                <h3 className="font-bold text-slate-900">Filters</h3>
              </div>
              <button onClick={() => setMobileFiltersOpen(false)} className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors">
                <X className="h-4 w-4 text-slate-500" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanel />
            </div>
          </div>
        </div>
      )}

      {/* ── Compare modal ── */}
      {showCompareModal && compareList.length > 0 && (
        <CompareModal
          properties={compareList}
          onClose={() => setShowCompareModal(false)}
          onNavigate={(id) => { setShowCompareModal(false); navigate(`/properties/${id}`); }}
        />
      )}
    </div>
  );
};

export default Search;
