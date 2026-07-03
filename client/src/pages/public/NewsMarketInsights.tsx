import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, ArrowRight } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

interface Article {
  id: string;
  title: string;
  content: string;
  published: boolean;
  createdAt: string;
  author?: { id: string; name: string };
}

export const NewsMarketInsights: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const res = await api.get('/articles');
        setArticles(res.data);
      } catch (err) {
        console.error('Error loading articles:', err);
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  const excerpt = (content: string) =>
    content.length > 160 ? `${content.slice(0, 160)}...` : content;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading market insights...</span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 w-full flex flex-col gap-8 animate-fade-in">
      <div className="flex items-center gap-3">
        <Newspaper className="h-7 w-7 text-blue-600" />
        <div>
          <p className="text-xs uppercase tracking-widest text-blue-600 font-semibold">Market Insights</p>
          <h1 className="text-2xl font-extrabold text-slate-900">News & Analysis</h1>
          <p className="text-slate-500 text-xs mt-0.5">Stay informed on real estate trends and opportunities.</p>
        </div>
      </div>

      {articles.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <Newspaper className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm">No articles published yet. Check back soon.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Link key={article.id} to={`/news/${article.id}`}>
              <Card hoverable className="glass-card h-full flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <Badge variant="info">Market Insight</Badge>
                  <span className="text-xs text-slate-400">{formatDate(article.createdAt)}</span>
                </div>
                <h2 className="font-bold text-slate-900 text-lg leading-snug">{article.title}</h2>
                <p className="text-sm text-slate-600 flex-1">{excerpt(article.content)}</p>
                {article.author ? (
                  <p className="text-xs text-slate-400">By {article.author.name}</p>
                ) : null}
                <span className="text-sm font-semibold text-blue-600 flex items-center gap-1">
                  Read more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsMarketInsights;
