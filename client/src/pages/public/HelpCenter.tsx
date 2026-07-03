import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, Search, Send } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

const faqs = [
  {
    q: 'How do I list a property?',
    a: 'Visit the Create Listing page, fill in your property details, and publish to the EstateHub marketplace.',
  },
  {
    q: 'Can I edit my listing after publishing?',
    a: 'Yes, you can update your property details anytime from the dashboard.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, bank transfers, and digital wallets.',
  },
  {
    q: 'How are disputes handled?',
    a: 'Our support team mediates disputes within 48 hours of filing.',
  },
  {
    q: 'How do I schedule a property visit?',
    a: 'Open any property listing and use the Schedule Visit form, or go to your dashboard bookings section.',
  },
];

export const HelpCenter: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketError, setTicketError] = useState('');

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.q.toLowerCase().includes(search.toLowerCase()) ||
      faq.a.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setTicketError('Please log in to submit a support ticket.');
      return;
    }

    setSubmitting(true);
    setTicketMessage('');
    setTicketError('');
    try {
      const res = await api.post('/support', { subject, description });
      setTicketMessage(res.data.message || 'Support ticket submitted successfully!');
      setSubject('');
      setDescription('');
    } catch (err: any) {
      setTicketError(err.response?.data?.message || 'Failed to submit support ticket.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 w-full flex flex-col gap-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <HelpCircle className="h-7 w-7 text-blue-600" />
          <div>
            <p className="text-xs uppercase tracking-widest text-blue-600 font-semibold">Help Center</p>
            <h1 className="text-2xl font-extrabold text-slate-900">Frequently Asked Questions</h1>
          </div>
        </div>
        <Link to="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
          Back to home
        </Link>
      </div>

      <Card className="glass-card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search help articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input pl-10 py-3 text-sm w-full text-slate-800 border-slate-300"
          />
        </div>
      </Card>

      <div className="flex flex-col gap-4">
        {filteredFaqs.length === 0 ? (
          <Card className="glass-card text-center py-8">
            <p className="text-slate-500 text-sm">No FAQs match your search.</p>
          </Card>
        ) : (
          filteredFaqs.map((faq, i) => (
            <details key={i} className="group glass-card rounded-xl cursor-pointer">
              <summary className="flex items-center justify-between font-semibold text-slate-900 p-6 list-none">
                {faq.q}
                <span className="text-slate-400 transition group-open:rotate-180 text-xs">▼</span>
              </summary>
              <p className="px-6 pb-6 text-sm text-slate-600">{faq.a}</p>
            </details>
          ))
        )}
      </div>

      <Card className="glass-card">
        <h2 className="text-lg font-bold text-slate-900 mb-2">Still need help?</h2>
        <p className="text-sm text-slate-600 mb-6">
          Contact our support team and we&apos;ll get back to you within 24 hours.
        </p>

        <form onSubmit={handleSubmitTicket} className="flex flex-col gap-4">
          <Input
            id="subject"
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief description of your issue"
            required
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="text-sm font-semibold text-slate-700">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              required
              placeholder="Tell us more about your issue..."
              className="form-input px-3.5 py-2.5 text-sm w-full text-slate-800 border-slate-300 resize-none"
            />
          </div>

          {!isAuthenticated ? (
            <p className="text-xs text-amber-600">
              You must be logged in to submit a ticket.{' '}
              <Link to="/login" className="text-blue-600 font-semibold hover:underline">
                Log in
              </Link>
            </p>
          ) : null}

          {ticketMessage ? (
            <p className="text-sm text-emerald-600 font-medium">{ticketMessage}</p>
          ) : null}
          {ticketError ? <p className="text-sm text-red-500 font-medium">{ticketError}</p> : null}

          <Button type="submit" isLoading={submitting} disabled={!isAuthenticated}>
            <Send className="h-4 w-4" />
            Submit Support Ticket
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default HelpCenter;
