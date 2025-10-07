import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import SimpleConnectionInput from '@/pages/equipment/components/simple-connection-input.tsx';
import { supabase } from '@/lib/supabase.ts';
import {
  ConnectionType,
  ConnectionInputs,
  ConnectionOutputs,
  Equipment,
  EquipmentMarker,
  Tag,
  Category,
  LocaleLabels,
  Locale
} from '@/types';

import { EquipmentFormData } from '@/types';

type EquipmentFormProps = {
  equipment?: Equipment;
  onSubmit: (data: EquipmentFormData) => void;
  onCancel: () => void;
};

export default function EquipmentForm({ equipment, onSubmit, onCancel }: EquipmentFormProps) {
  const [formData, setFormData] = useState({
    name: {
      [Locale.English]: '',
      [Locale.Russian]: '',
    },
    descr: '',
    icon: '',
    inputs: Object.values(ConnectionType).reduce((acc, type) => ({ ...acc, [type]: 0 }), {} as ConnectionInputs),
    outputs: Object.values(ConnectionType).reduce((acc, type) => ({ ...acc, [type]: 0 }), {} as ConnectionOutputs),
    picture: '',
    category_id: '',
    tags: [] as Tag[],
    marker: EquipmentMarker.EXTRA,
  });
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [availableCategories, setAvailableCategories] = useState<Category[]>([]);
  const [pictureUrl, setPictureUrl] = useState('');
  const [pictureMode, setPictureMode] = useState<'file' | 'url'>('file');

  // console.log(formData);

  useEffect(() => {
    void fetchTags();
    void fetchCategories();
  }, []);

  useEffect(() => {
    if (equipment) {
      // Handle both old string format and new localized object format
      const getNameData = () => {
        if (equipment.name && typeof equipment.name === 'object') {
          return {
            [Locale.English]: equipment.name[Locale.English] || '',
            [Locale.Russian]: equipment.name[Locale.Russian] || '',
          };
        }

        // Fallback to empty strings
        return {
          [Locale.English]: '',
          [Locale.Russian]: '',
        };
      };

      setFormData({
        name: getNameData(),
        descr: equipment.descr || '',
        icon: equipment.icon || '',
        inputs: equipment.inputs,
        outputs: equipment.outputs,
        picture: equipment.picture || '',
        category_id: equipment.category_id || '',
        tags: equipment.tags || [],
        marker: equipment.marker || EquipmentMarker.EXTRA,
      });
    }
  }, [equipment]);
  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    if (error) {
      console.error('Error fetching categories:', error);
    } else {
      setAvailableCategories(data || []);
    }
  };

  const fetchTags = async () => {
    const { data, error } = await supabase
      .from('tags')
      .select('*')
      .order('name');

    if (error) {
      console.error('Error fetching tags:', error);
    } else {
      setAvailableTags(data || []);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const toggleTag = (tag: Tag) => {
    const isSelected = formData.tags.some((t) => t.id === tag.id);
    if (isSelected) {
      setFormData({
        ...formData,
        tags: formData.tags.filter((t) => t.id !== tag.id),
      });
    } else {
      setFormData({
        ...formData,
        tags: [...formData.tags, tag],
      });
    }
  };

  const selectCategory = (category: Category) => {
    setFormData({
      ...formData,
      category_id: category.id,
    });
  };

  const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, picture: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePictureUrlSet = () => {
    if (pictureUrl.trim()) {
      fetch(pictureUrl)
        .then(response => response.blob())
        .then(blob => {
          const reader = new FileReader();
          reader.onloadend = () => {
            setFormData({ ...formData, picture: reader.result as string });
          };
          reader.readAsDataURL(blob);
        })
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">
            {equipment ? 'Edit Equipment' : 'Add New Equipment'}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Equipment Name *
            </label>

            <div className="grid grid-cols-2 gap-4">
              {Object.values(Locale).map((locale) => (
                <div key={locale}>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    {LocaleLabels[locale]}
                  </label>
                  <input
                    type="text"
                    required={locale === Locale.English}
                    value={formData.name[locale] || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      name: { ...formData.name, [locale]: e.target.value }
                    })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={`Enter equipment name in ${LocaleLabels[locale]}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.descr}
              onChange={(e) => setFormData({ ...formData, descr: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter equipment description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Icon Name
              </label>
              <input
                type="text"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter lucide icon name (e.g., Monitor, Mic, Camera)"
              />
              <p className="text-xs text-gray-500 mt-1">
                Browse icons at <a href="https://lucide.dev/icons" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">lucide.dev/icons</a>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Picture
              </label>
              <div className="flex gap-2 mb-2">
                <button
                  type="button"
                  onClick={() => setPictureMode('file')}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    pictureMode === 'file'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Upload File
                </button>

                <button
                  type="button"
                  onClick={() => setPictureMode('url')}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    pictureMode === 'url'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  From URL
                </button>
              </div>

              {pictureMode === 'file' ? (
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePictureChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={pictureUrl}
                    onChange={(e) => setPictureUrl(e.target.value)}
                    placeholder="Enter image URL"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={handlePictureUrlSet}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Set
                  </button>
                </div>
              )}

              {formData.picture && (
                <div className="mt-2 relative w-fit">
                  <img
                    src={formData.picture}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, picture: '' })}
                    className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <SimpleConnectionInput
              label="Inputs"
              connections={formData.inputs}
              onChange={(inputs) => setFormData({ ...formData, inputs })}
            />
            <SimpleConnectionInput
              label="Outputs"
              connections={formData.outputs}
              onChange={(outputs) => setFormData({ ...formData, outputs })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <div className="flex flex-wrap gap-2">
              {availableCategories.map((category) => {
                const isSelected = formData.category_id === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => selectCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Equipment Type *
            </label>
            <div className="flex flex-wrap gap-2">
              {Object.values(EquipmentMarker).map((marker) => {
                const isSelected = formData.marker === marker;
                return (
                  <button
                    key={marker}
                    type="button"
                    onClick={() => setFormData({ ...formData, marker })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {marker.charAt(0).toUpperCase() + marker.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const isSelected = formData.tags.some((t) => t.id === tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tag.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {equipment ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
