import { useState, useEffect } from 'react';
import { Plus, RefreshCw, CreditCard as Edit, Trash2, FileText, CheckCircle, Circle } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Article = {
  id: string;
  title: string;
  content: string;
  slug_id: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};

type Slug = {
  id: string;
  slug: string;
  title: string;
};

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [slugs, setSlugs] = useState<Slug[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | undefined>();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    slug_id: '',
    published: false,
  });

  useEffect(() => {
    fetchArticles();
    fetchSlugs();
  }, []);

  const fetchArticles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching articles:', error);
    } else {
      setArticles(data || []);
    }
    setLoading(false);
  };

  const fetchSlugs = async () => {
    const { data, error } = await supabase
      .from('slugs')
      .select('*')
      .order('title');

    if (error) {
      console.error('Error fetching slugs:', error);
    } else {
      setSlugs(data || []);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const dataToSubmit = {
      ...formData,
      slug_id: formData.slug_id || null,
    };

    if (editingArticle) {
      const { error } = await supabase
        .from('articles')
        .update({ ...dataToSubmit, updated_at: new Date().toISOString() })
        .eq('id', editingArticle.id);

      if (error) {
        console.error('Error updating article:', error);
        alert('Failed to update article');
      } else {
        setShowForm(false);
        setEditingArticle(undefined);
        setFormData({ title: '', content: '', slug_id: '', published: false });
        fetchArticles();
      }
    } else {
      const { error } = await supabase.from('articles').insert([dataToSubmit]);

      if (error) {
        console.error('Error creating article:', error);
        alert('Failed to create article');
      } else {
        setShowForm(false);
        setFormData({ title: '', content: '', slug_id: '', published: false });
        fetchArticles();
      }
    }
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      content: article.content,
      slug_id: article.slug_id || '',
      published: article.published,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    const { error } = await supabase.from('articles').delete().eq('id', id);

    if (error) {
      console.error('Error deleting article:', error);
      alert('Failed to delete article');
    } else {
      fetchArticles();
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingArticle(undefined);
    setFormData({ title: '', content: '', slug_id: '', published: false });
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold text-gray-800">Articles</h1>
          <div className="flex gap-3">
            <button
              onClick={fetchArticles}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus size={20} />
              Add Article
            </button>
          </div>
        </div>
        <p className="text-gray-600">Manage articles and blog posts</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg mb-4">No articles found</p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Add Your First Article
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center gap-6 p-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={24} className="text-orange-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-gray-800">{article.title}</h3>
                    {article.published ? (
                      <CheckCircle size={18} className="text-green-600" />
                    ) : (
                      <Circle size={18} className="text-gray-400" />
                    )}
                  </div>
                  {article.content && (
                    <p className="text-sm text-gray-600 line-clamp-1">{article.content}</p>
                  )}
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(article)}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingArticle ? 'Edit Article' : 'Add New Article'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Article title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Article content"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Slug
                </label>
                <select
                  value={formData.slug_id}
                  onChange={(e) => setFormData({ ...formData, slug_id: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">No slug</option>
                  {slugs.map((slug) => (
                    <option key={slug.id} value={slug.id}>
                      {slug.title} (/{slug.slug})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="published"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="published" className="text-sm font-medium text-gray-700">
                  Published
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingArticle ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
