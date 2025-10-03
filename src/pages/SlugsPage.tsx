import { useState, useEffect } from 'react';
import { Plus, RefreshCw, CreditCard as Edit, Trash2, Link as LinkIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Slug = {
  id: string;
  slug: string;
  title: string;
  created_at: string;
  updated_at: string;
};

export default function SlugsPage() {
  const [slugs, setSlugs] = useState<Slug[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSlug, setEditingSlug] = useState<Slug | undefined>();
  const [formData, setFormData] = useState({ slug: '', title: '' });

  useEffect(() => {
    fetchSlugs();
  }, []);

  const fetchSlugs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('slugs')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching slugs:', error);
    } else {
      setSlugs(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.slug.trim() || !formData.title.trim()) return;

    if (editingSlug) {
      const { error } = await supabase
        .from('slugs')
        .update({ ...formData, updated_at: new Date().toISOString() })
        .eq('id', editingSlug.id);

      if (error) {
        console.error('Error updating slug:', error);
        alert('Failed to update slug');
      } else {
        setShowForm(false);
        setEditingSlug(undefined);
        setFormData({ slug: '', title: '' });
        fetchSlugs();
      }
    } else {
      const { error } = await supabase.from('slugs').insert([formData]);

      if (error) {
        console.error('Error creating slug:', error);
        alert('Failed to create slug');
      } else {
        setShowForm(false);
        setFormData({ slug: '', title: '' });
        fetchSlugs();
      }
    }
  };

  const handleEdit = (slug: Slug) => {
    setEditingSlug(slug);
    setFormData({ slug: slug.slug, title: slug.title });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this slug?')) return;

    const { error } = await supabase.from('slugs').delete().eq('id', id);

    if (error) {
      console.error('Error deleting slug:', error);
      alert('Failed to delete slug');
    } else {
      fetchSlugs();
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingSlug(undefined);
    setFormData({ slug: '', title: '' });
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold text-gray-800">Slugs</h1>
          <div className="flex gap-3">
            <button
              onClick={fetchSlugs}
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
              Add Slug
            </button>
          </div>
        </div>
        <p className="text-gray-600">Manage URL slugs</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : slugs.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg mb-4">No slugs found</p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Add Your First Slug
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {slugs.map((slug) => (
            <div
              key={slug.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center gap-6 p-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-50 to-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <LinkIcon size={24} className="text-green-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-gray-800">{slug.title}</h3>
                  <p className="text-sm text-gray-500 font-mono">/{slug.slug}</p>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(slug)}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(slug.id)}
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
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingSlug ? 'Edit Slug' : 'Add New Slug'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Slug *
                </label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                  placeholder="my-slug"
                />
              </div>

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
                  placeholder="My Slug Title"
                />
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
                  {editingSlug ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
