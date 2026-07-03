import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Newspaper } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

interface Article {
  id: string;
  title: string;
  content: string;
  published: boolean;
  createdAt: string;
  author?: { id: string; name: string; profileImage?: string };
}

export const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        console.error('Error loading article:', err);
        setArticle(null);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading article...</span>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10">
        <Card className="glass-card text-center py-16">
          <p className="text-slate-500 mb-4">Article not found.</p>
          <Link to="/news">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" />
              Back to News
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 py-10 w-full animate-fade-in">
      <Link
        to="/news"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to News
      </Link>

      <Card className="glass-card flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-blue-600" />
          <Badge variant="info">Market Insight</Badge>
          <span className="text-xs text-slate-400 ml-auto">{formatDate(article.createdAt)}</span>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">{article.title}</h1>

        {article.author ? (
          <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
            <img
              src={article.author.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80'}
              alt={article.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-bold text-slate-900">{article.author.name}</p>
              <p className="text-xs text-slate-400">Contributor</p>
            </div>
          </div>
        ) : null}

        <div className="prose prose-slate max-w-none">
          {article.content.split('\n').map((paragraph, i) =>
            paragraph.trim() ? (
              <p key={i} className="text-slate-700 text-base leading-relaxed mb-4">
                {paragraph}
              </p>
            ) : null
          )}
        </div>
      </Card>
    </article>
  );
};

export default ArticleDetail;
