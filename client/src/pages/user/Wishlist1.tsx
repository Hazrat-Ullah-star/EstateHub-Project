import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Trash2, MapPin } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface WishlistItem {
  id: string;
  propertyId: string;
  property: Property;
  createdAt: string;
}

export const Wishlist1: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const res = await api.get('/wishlist');
      setItems(res.data);
    } catch (err) {
      console.error('Error loading wishlist:', err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id: string) => {
    setRemovingId(id);
    try {
      await api.delete(`/wishlist/${id}`);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Error removing from wishlist:', err);
    } finally {
      setRemovingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading wishlist...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Heart className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Wishlist</h1>
          <p className="text-slate-500 text-xs mt-0.5">{items.length} saved propert{items.length === 1 ? 'y' : 'ies'}.</p>
        </div>
      </div>

      {items.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <Heart className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm mb-4">Your wishlist is empty. Start saving properties you love.</p>
          <Button onClick={() => navigate('/search')}>Browse Properties</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <Card key={item.id} hoverable className="glass-card p-0 overflow-hidden flex flex-col">
              <div
                className="relative cursor-pointer"
                onClick={() => navigate(`/properties/${item.propertyId}`)}
              >
                <img
                  src={item.property?.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'}
                  alt={item.property?.title}
                  className="w-full h-44 object-cover"
                />
                <span className="absolute top-3 left-3">
                  <Badge variant="info">{item.property?.purpose}</Badge>
                </span>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3 className="font-bold text-slate-900 text-sm truncate">{item.property?.title}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 shrink-0" /> {item.property?.address}
                </p>
                <p className="text-lg font-black text-blue-600">
                  ${item.property?.price?.toLocaleString()}
                </p>
                <div className="flex gap-2 mt-auto">
                  <Button
                    className="flex-1"
                    onClick={() => navigate(`/properties/${item.propertyId}`)}
                  >
                    View
                  </Button>
                  <Button
                    variant="danger"
                    isLoading={removingId === item.id}
                    onClick={() => handleRemove(item.id)}
                    className="px-3"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist1;
