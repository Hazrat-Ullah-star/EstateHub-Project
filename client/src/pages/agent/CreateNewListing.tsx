import React, { useEffect, useState, useRef, useCallback, DragEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PlusCircle, Save, Upload, X, Image as ImageIcon, CloudOff, CheckCircle2 } from 'lucide-react';
import api from '../../services/api/axios';
import { PropertyPurpose } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const PROPERTY_TYPES = ['Apartment', 'Villa', 'Townhouse', 'Condo', 'Land Plot', 'House'];
const AMENITY_OPTIONS = [
  'Pool', 'Gym', 'Parking', 'Garden', 'Security',
  'Elevator', 'Balcony', 'Fireplace', 'Pet Friendly', 'CCTV',
  'Concierge', 'Rooftop', 'Laundry', 'Storage',
];

const DRAFT_KEY = 'estatehub_listing_draft';

// ─── Draft helpers ────────────────────────────────────────────────────────────
function loadDraft() {
  try { return JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null'); } catch { return null; }
}
function saveDraft(data: object) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
}
function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}

// ─── Dropzone component ───────────────────────────────────────────────────────
interface DropzoneProps {
  previews: string[];
  onFiles: (files: File[]) => void;
  onRemove: (idx: number) => void;
  uploading: boolean;
}
const Dropzone: React.FC<DropzoneProps> = ({ previews, onFiles, onRemove, uploading }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'));
    if (files.length) onFiles(files);
  }, [onFiles]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length) onFiles(files);
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 cursor-pointer transition-all
          ${dragging
            ? 'border-blue-500 bg-blue-50 scale-[1.01]'
            : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:bg-blue-50/30'
          }`}
      >
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleChange} />
        {uploading ? (
          <>
            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center animate-pulse">
              <Upload className="h-6 w-6 text-blue-500" />
            </div>
            <p className="text-sm font-semibold text-blue-600">Uploading images…</p>
          </>
        ) : (
          <>
            <div className={`h-12 w-12 rounded-full flex items-center justify-center transition-all ${dragging ? 'bg-blue-200' : 'bg-slate-200'}`}>
              <ImageIcon className={`h-6 w-6 ${dragging ? 'text-blue-600' : 'text-slate-400'}`} />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-slate-700">Drag & drop images here</p>
              <p className="text-xs text-slate-400 mt-0.5">or <span className="text-blue-600 underline">browse files</span> · JPG, PNG, WEBP</p>
            </div>
          </>
        )}
      </div>

      {/* Preview grid */}
      {previews.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {previews.map((src, idx) => (
            <div key={idx} className="relative group rounded-lg overflow-hidden border border-slate-200 aspect-square bg-slate-100">
              <img src={src} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all" />
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onRemove(idx); }}
                className="absolute top-1 right-1 h-5 w-5 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
              {idx === 0 && (
                <span className="absolute bottom-1 left-1 text-[10px] font-bold bg-blue-600 text-white px-1.5 py-0.5 rounded">Cover</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────
export const CreateNewListing: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [type, setType] = useState('Apartment');
  const [purpose, setPurpose] = useState<PropertyPurpose>(PropertyPurpose.SALE);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [beds, setBeds] = useState('');
  const [baths, setBaths] = useState('');
  const [area, setArea] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [tourUrl, setTourUrl] = useState('');

  // Image state
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]); // from edit
  const [uploading, setUploading] = useState(false);

  // Meta state
  const [loading, setLoading] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(!!editId);
  const [error, setError] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);
  const [draftLoaded, setDraftLoaded] = useState(false);

  // Build snapshot for draft
  const getSnapshot = () => ({ title, description, price, address, latitude, longitude, type, purpose, amenities, beds, baths, area, videoUrl, tourUrl });

  // Auto-save draft every 10 seconds
  useEffect(() => {
    if (editId || !title) return; // don't draft empty or edit mode
    const id = setInterval(() => {
      saveDraft(getSnapshot());
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 2500);
    }, 10_000);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, price, address, latitude, longitude, type, purpose, amenities, beds, baths, area, videoUrl, tourUrl]);

  // Load draft on mount (if new listing)
  useEffect(() => {
    if (editId) return;
    const draft = loadDraft();
    if (draft) {
      setTitle(draft.title ?? '');
      setDescription(draft.description ?? '');
      setPrice(draft.price ?? '');
      setAddress(draft.address ?? '');
      setLatitude(draft.latitude ?? '');
      setLongitude(draft.longitude ?? '');
      setType(draft.type ?? 'Apartment');
      setPurpose(draft.purpose ?? PropertyPurpose.SALE);
      setAmenities(draft.amenities ?? []);
      setBeds(draft.beds ?? '');
      setBaths(draft.baths ?? '');
      setBeds(draft.beds ?? '');
      setBaths(draft.baths ?? '');
      setArea(draft.area ?? '');
      setVideoUrl(draft.videoUrl ?? '');
      setTourUrl(draft.tourUrl ?? '');
      setDraftLoaded(true);
    }
  }, [editId]);

  // Load property for edit
  useEffect(() => {
    if (!editId) return;
    const load = async () => {
      try {
        const res = await api.get(`/properties/${editId}`);
        const p = res.data;
        setTitle(p.title);
        setDescription(p.description);
        setPrice(String(p.price));
        setAddress(p.address);
        setLatitude(String(p.latitude));
        setLongitude(String(p.longitude));
        setType(p.type);
        setPurpose(p.purpose);
        setAmenities(p.amenities || []);
        setImageUrls(p.images || []);
        setImagePreviews(p.images || []);
        setBeds(String(p.beds ?? ''));
        setBaths(String(p.baths ?? ''));
        setArea(String(p.area ?? ''));
        setVideoUrl(p.videos?.[0] ?? '');
        setTourUrl(p.tourUrl ?? '');
      } catch {
        setError('Failed to load listing for editing.');
      } finally {
        setLoadingEdit(false);
      }
    };
    load();
  }, [editId]);

  // Handle new image files from dropzone
  const handleNewFiles = useCallback((files: File[]) => {
    const newPreviews = files.map((f) => URL.createObjectURL(f));
    setImagePreviews((prev) => [...prev, ...newPreviews]);
    setImageFiles((prev) => [...prev, ...files]);
  }, []);

  const handleRemovePreview = (idx: number) => {
    setImagePreviews((prev) => prev.filter((_, i) => i !== idx));
    setImageFiles((prev) => prev.filter((_, i) => i !== idx));
    setImageUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const toggleAmenity = (a: string) => {
    setAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
  };

  const handleManualSaveDraft = () => {
    saveDraft(getSnapshot());
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2500);
  };

  // Upload images to server and return URLs
  const uploadImages = async (): Promise<string[]> => {
    if (!imageFiles.length) return imageUrls;
    setUploading(true);
    const uploaded: string[] = [];
    try {
      for (const file of imageFiles) {
        const form = new FormData();
        form.append('file', file);
        const res = await api.post('/upload/image', form, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        uploaded.push(res.data.url);
      }
    } finally {
      setUploading(false);
    }
    return [...imageUrls.filter((u) => !u.startsWith('blob:')), ...uploaded];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const finalImages = await uploadImages();
      const payload = {
        title, description,
        price: parseFloat(price),
        address,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        type, purpose, amenities,
        images: finalImages,
        videos: videoUrl ? [videoUrl] : [],
        tourUrl: tourUrl || undefined,
        beds: beds ? parseInt(beds) : undefined,
        baths: baths ? parseInt(baths) : undefined,
        area: area ? parseFloat(area) : undefined,
      };

      if (editId) {
        await api.put(`/properties/${editId}`, payload);
      } else {
        await api.post('/properties', payload);
        clearDraft();
      }
      navigate('/dashboard/agent/listings');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loadingEdit) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading listing data…</span>
      </div>
    );
  }

  const inputClass =
    'w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all';

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-md">
            <PlusCircle className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {editId ? 'Edit Listing' : 'Create New Listing'}
            </h1>
            <p className="text-slate-500 text-xs mt-0.5">Submit a property for review and approval.</p>
          </div>
        </div>

        {/* Draft status */}
        {!editId && (
          <div className="flex items-center gap-2">
            {draftSaved && (
              <span className="flex items-center gap-1 text-xs text-emerald-600 font-semibold animate-fade-in">
                <CheckCircle2 className="h-3.5 w-3.5" /> Draft saved
              </span>
            )}
            <button
              type="button"
              onClick={handleManualSaveDraft}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Save className="h-3.5 w-3.5" /> Save Draft
            </button>
          </div>
        )}
      </div>

      {/* Draft banner */}
      {draftLoaded && (
        <div className="flex items-center justify-between gap-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm">
          <div className="flex items-center gap-2">
            <CloudOff className="h-4 w-4 text-amber-600 shrink-0" />
            <span className="text-amber-800 font-semibold">Draft restored from your last session.</span>
          </div>
          <button
            type="button"
            onClick={() => { clearDraft(); setTitle(''); setDescription(''); setPrice(''); setAddress(''); setLatitude(''); setLongitude(''); setAmenities([]); setDraftLoaded(false); }}
            className="text-xs text-amber-600 underline font-semibold shrink-0"
          >
            Discard draft
          </button>
        </div>
      )}

      <Card className="glass-card">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 flex items-center gap-2">
              <X className="h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          {/* ── Section 1: Basic Info ── */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Property Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Title <span className="text-red-500">*</span></label>
                <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Luxury 3BR Apartment in Dubai Marina" required />
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Description <span className="text-red-500">*</span></label>
                <textarea className={`${inputClass} min-h-[90px] resize-y`} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the property in detail…" required />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Price (USD) <span className="text-red-500">*</span></label>
                <input className={inputClass} type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="850000" required />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Purpose <span className="text-red-500">*</span></label>
                <select className={inputClass} value={purpose} onChange={(e) => setPurpose(e.target.value as PropertyPurpose)}>
                  <option value="SALE">For Sale</option>
                  <option value="RENT">For Rent</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Property Type</label>
                <select className={inputClass} value={type} onChange={(e) => setType(e.target.value)}>
                  {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Area (sq ft)</label>
                <input className={inputClass} type="number" min="0" value={area} onChange={(e) => setArea(e.target.value)} placeholder="1200" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Bedrooms</label>
                <input className={inputClass} type="number" min="0" max="20" value={beds} onChange={(e) => setBeds(e.target.value)} placeholder="3" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Bathrooms</label>
                <input className={inputClass} type="number" min="0" max="20" value={baths} onChange={(e) => setBaths(e.target.value)} placeholder="2" />
              </div>
            </div>
          </div>

          {/* ── Section 2: Location ── */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Location</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Full Address <span className="text-red-500">*</span></label>
                <input className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Corniche Road, Dubai, UAE" required />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Latitude</label>
                <input className={inputClass} type="number" step="any" value={latitude} onChange={(e) => setLatitude(e.target.value)} placeholder="25.2048" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Longitude</label>
                <input className={inputClass} type="number" step="any" value={longitude} onChange={(e) => setLongitude(e.target.value)} placeholder="55.2708" />
              </div>
            </div>
          </div>

          {/* ── Section 3: Amenities ── */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {AMENITY_OPTIONS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => toggleAmenity(a)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all active:scale-95 ${
                    amenities.includes(a)
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* ── Section 3.5: Media & Virtual Tours ── */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Media & Tours</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Video Tour URL (YouTube, Vimeo or MP4 Link)</label>
                <input className={inputClass} value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">360° Virtual Tour Link</label>
                <input className={inputClass} value={tourUrl} onChange={(e) => setTourUrl(e.target.value)} placeholder="https://my.matterport.com/show/?m=..." />
              </div>
            </div>
          </div>

          {/* ── Section 4: Images ── */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Property Images</h3>
            <Dropzone
              previews={imagePreviews}
              onFiles={handleNewFiles}
              onRemove={handleRemovePreview}
              uploading={uploading}
            />
            <p className="text-xs text-slate-400 mt-2">First image will be used as the cover photo. Max 10 images.</p>
          </div>

          {/* ── Actions ── */}
          <div className="flex gap-3 pt-2 border-t border-slate-100">
            <Button type="submit" isLoading={loading || uploading} className="flex items-center gap-2">
              <Save className="h-4 w-4" /> {editId ? 'Update Listing' : 'Submit for Review'}
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/dashboard/agent/listings')}>
              Cancel
            </Button>
            {!editId && (
              <Button type="button" variant="ghost" className="ml-auto text-xs" onClick={handleManualSaveDraft}>
                <Save className="h-3.5 w-3.5" /> Save Draft
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CreateNewListing;
