import React, { useState } from 'react';
import { MessageSquare, Star, Send } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const UIFeedbackKit: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError('Please select a rating.');
      return;
    }
    setSubmitting(true);
    setMessage('');
    setError('');
    try {
      if (isAuthenticated) {
        await api.post('/support', {
          subject: `UI Feedback (${rating}/5 stars)`,
          description: comment || 'No additional comments.',
        });
      }
      setMessage('Thank you for your feedback!');
      setRating(0);
      setComment('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-xl mx-auto">
      <div className="flex items-center gap-3">
        <MessageSquare className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">UI Feedback</h1>
          <p className="text-slate-500 text-xs mt-0.5">Help us improve the EstateHub experience.</p>
        </div>
      </div>

      <Card className="glass-card">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-2">Rate your experience</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className={`p-2 rounded-lg transition ${rating >= n ? 'text-amber-500' : 'text-slate-300 hover:text-amber-300'}`}
                >
                  <Star className="h-6 w-6" fill={rating >= n ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">Comments</label>
            <textarea
              className="form-input px-3.5 py-2.5 text-xs min-h-[100px]"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you like or what could be better?"
            />
          </div>

          <Button type="submit" isLoading={submitting}>
            <Send className="h-4 w-4" />
            Submit Feedback
          </Button>
          {message && <p className="text-sm text-emerald-600">{message}</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>
      </Card>
    </div>
  );
};

export default UIFeedbackKit;
