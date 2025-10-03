import { useState, useEffect } from 'react';
import { Plus, RefreshCw, CreditCard as Edit, Trash2, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Translation = {
  id: string;
  key: string;
  locale: string;
  value: string;
  created_at: string;
  updated_at: string;
};

export default function InternationalPage() {
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTranslation, setEditingTranslation] = useState<Translation | undefined>();
  const [formData, setFormData] = useState({
    key: '',
    locale: '',
    value: '',
  });

  useEffect(() => {
    fetchTranslations();
  }, []);

  const fetchTranslations = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('international')
      .select('*')
      .order('key', { ascending: true });

    if (error) {
      console.error('Error fetching translations:', error);
    } else {
      setTranslations(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.key.trim() || !formData.locale.trim() || !formData.value.trim()) return;

    if (editingTranslation) {
      const { error } = await supabase
        .from('international')
        .update({ ...formData, updated_at: new Date().toISOString() })
        .eq('id', editingTranslation.id);

      if (error) {
        console.error('Error updating translation:', error);
        alert('Failed to update translation');
      } else {
        setShowForm(false);
        setEditingTranslation(undefined);
        setFormData({ key: '', locale: '', value: '' });
        fetchTranslations();
      }
    } else {
      const { error } = await supabase.from('international').insert([formData]);

      if (error) {
        console.error('Error creating translation:', error);
        alert('Failed to create translation');
      } else {
        setShowForm(false);
        setFormData({ key: '', locale: '', value: '' });
        fetchTranslations();
      }
    }
  };

  const handleEdit = (translation: Translation) => {
    setEditingTranslation(translation);
    setFormData({
      key: translation.key,
      locale: translation.locale,
      value: translation.value,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this translation?')) return;

    const { error } = await supabase.from('international').delete().eq('id', id);

    if (error) {
      console.error('Error deleting translation:', error);
      alert('Failed to delete translation');
    } else {
      fetchTranslations();
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTranslation(undefined);
    setFormData({ key: '', locale: '', value: '' });
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold text-gray-800">International</h1>
          <div className="flex gap-3">
            <button
              onClick={fetchTranslations}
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
              Add Translation
            </button>
          </div>
        </div>
        <p className="text-gray-600">Manage internationalization and translations</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : translations.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg mb-4">No translations found</p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Add Your First Translation
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {translations.map((translation) => (
            <div
              key={translation.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="flex items-center gap-6 p-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe size={24} className="text-cyan-600" />
                </div>

                <div className="flex-1 min-w-0 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Key</p>
                    <p className="text-sm font-medium text-gray-800 font-mono">{translation.key}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Locale</p>
                    <p className="text-sm font-medium text-gray-800 uppercase">{translation.locale}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Value</p>
                    <p className="text-sm text-gray-800 line-clamp-1">{translation.value}</p>
                  </div>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(translation)}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(translation.id)}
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
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingTranslation ? 'Edit Translation' : 'Add New Translation'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Key *
                </label>
                <input
                  type="text"
                  required
                  value={formData.key}
                  onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                  placeholder="app.welcome.title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Locale *
                </label>
                <input
                  type="text"
                  required
                  value={formData.locale}
                  onChange={(e) => setFormData({ ...formData, locale: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="en"
                  maxLength={5}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Language code (e.g., en, es, fr, de)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Value *
                </label>
                <textarea
                  required
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Translated text"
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
                  {editingTranslation ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
