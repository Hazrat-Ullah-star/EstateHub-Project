import React, { useEffect, useState } from 'react';
import { Newspaper, Plus, Pencil, Trash2, Save } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface Article {
  id: string;
  title: string;
  content: string;
  published: boolean;
  createdAt: string;
  author?: { id: string; name: string };
}

export const NewsManagementCMS: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const res = await api.get('/articles');
      setArticles(res.data);
    } catch (err) {
      console.error('Error loading articles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const resetForm = () => {
    setTitle('');
    setContent('');
    setPublished(false);
    setEditingId(null);
    setError('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        const res = await api.patch(`/articles/${editingId}`, { title, content, published });
        setArticles((prev) =>
          prev.map((a) => (a.id === editingId ? res.data.article : a))
        );
        if (published && !articles.find((a) => a.id === editingId)) {
          setArticles((prev) => [...prev, res.data.article]);
        }
      } else {
        const res = await api.post('/articles', { title, content, published });
        if (published) {
          setArticles((prev) => [res.data.article, ...prev]);
        }
      }
      resetForm();
      await fetchArticles();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save article.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (article: Article) => {
    setEditingId(article.id);
    setTitle(article.title);
    setContent(article.content);
    setPublished(article.published);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this article?')) return;
    try {
      await api.delete(`/articles/${id}`);
      setArticles((prev) => prev.filter((a) => a.id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const inputClass =
    'w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500';

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Newspaper className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">News Management CMS</h1>
          <p className="text-slate-500 text-xs mt-0.5">Create and manage market insight articles</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass-card">
          <h3 className="font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
            {editingId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editingId ? 'Edit Article' : 'New Article'}
          </h3>
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Title</label>
              <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-600">Content</label>
              <textarea className={`${inputClass} min-h-[160px]`} value={content} onChange={(e) => setContent(e.target.value)} required />
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="rounded" />
              Publish immediately
            </label>
            <div className="flex gap-2">
              <Button type="submit" isLoading={saving}>
                <Save className="h-4 w-4" /> {editingId ? 'Update' : 'Create'}
              </Button>
              {editingId && (
                <Button type="button" variant="secondary" onClick={resetForm}>Cancel</Button>
              )}
            </div>
          </form>
        </Card>

        <Card className="glass-card flex flex-col gap-4">
          <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">
            Published Articles ({articles.length})
          </h3>
          {loading ? (
            <p className="text-slate-400 text-xs py-6 text-center">Loading...</p>
          ) : articles.length === 0 ? (
            <p className="text-slate-400 text-xs py-6 text-center">No published articles yet.</p>
          ) : (
            articles.map((article) => (
              <div key={article.id} className="p-4 bg-slate-50 rounded-lg flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-slate-900 text-sm">{article.title}</h4>
                  <Badge variant={article.published ? 'success' : 'warning'}>
                    {article.published ? 'Published' : 'Draft'}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2">{article.content}</p>
                <div className="flex gap-2 mt-1">
                  <Button variant="secondary" className="text-xs py-1.5" onClick={() => handleEdit(article)}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Button>
                  <Button variant="danger" className="text-xs py-1.5" onClick={() => handleDelete(article.id)}>
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </Button>
                </div>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
};

export default NewsManagementCMS;
