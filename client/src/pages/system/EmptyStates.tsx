import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Inbox, Search, Heart, Calendar, FileQuestion } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const EMPTY_STATES = [
  {
    icon: Inbox,
    title: 'No messages',
    desc: 'Start a conversation with an agent from any property listing.',
    action: 'Browse Properties',
    path: '/search',
  },
  {
    icon: Heart,
    title: 'Empty wishlist',
    desc: 'Save properties you love to compare them later.',
    action: 'Explore Listings',
    path: '/search',
  },
  {
    icon: Calendar,
    title: 'No bookings',
    desc: 'Schedule a visit to see properties in person.',
    action: 'Find Properties',
    path: '/search',
  },
  {
    icon: Search,
    title: 'No results',
    desc: 'Try adjusting your search filters or keywords.',
    action: 'Clear Filters',
    path: '/search',
  },
  {
    icon: FileQuestion,
    title: 'Nothing here yet',
    desc: 'Content will appear once you start using the platform.',
    action: 'Go Home',
    path: '/',
  },
];

export const EmptyStates: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Empty State Gallery</h1>
        <p className="text-slate-500 text-xs mt-0.5">Reference patterns for zero-data UI states.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EMPTY_STATES.map(({ icon: Icon, title, desc, action, path }) => (
          <Card key={title} className="glass-card text-center py-10 flex flex-col items-center gap-3">
            <Icon className="h-12 w-12 text-slate-300" />
            <h3 className="font-bold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500 max-w-xs">{desc}</p>
            <Button variant="secondary" onClick={() => navigate(path)} className="mt-2">
              {action}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EmptyStates;
