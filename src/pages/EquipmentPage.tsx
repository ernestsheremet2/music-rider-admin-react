import { useCallback, useEffect, useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { supabase, Equipment, Tag, Category } from '../lib/supabase';
import { useLocale } from '../lib/locale-context';
import { localizedContent, Locale } from '../lib/locales';

type CategoryWithCount = Category & { count: number };
import EquipmentCard from '../components/EquipmentCard';
import EquipmentForm from '../components/EquipmentForm';

export default function EquipmentPage() {
  const { locale } = useLocale();
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | undefined>();

  const fetchCategories = async () => {
    const { data: categoriesData, error: categoriesError } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (categoriesError) {
      console.error('Error fetching categories:', categoriesError);
      return;
    }

    // Get count of equipment per category
    const equipmentCounts: Record<string, number> = {};
    const { data: equipmentData } = await supabase
      .from('equipment')
      .select('category_id');

    (equipmentData || []).forEach((item) => {
      if (item.category_id) {
        equipmentCounts[item.category_id] = (equipmentCounts[item.category_id] || 0) + 1;
      }
    });

    const categoriesWithCount = (categoriesData || []).map((category) => ({
      ...category,
      count: equipmentCounts[category.id] || 0,
    }));

    setCategories(categoriesWithCount);
  };

  const fetchEquipment = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from('equipment')
      .select('*, category:categories(*)');

    if (selectedCategory !== 'all') {
      query = query.eq('category_id', selectedCategory);
    }

    const { data: equipmentData, error: equipmentError } = await query;

    if (equipmentError) {
      console.error('Error fetching equipment:', equipmentError);
      setLoading(false);
      return;
    }

    const equipmentWithTags = await Promise.all(
      (equipmentData || []).map(async (eq) => {
        const { data: tagData } = await supabase
          .from('equipment_tags')
          .select('tag_id, tags(id, name)')
          .eq('equipment_id', eq.id);

        interface EquipmentTagJoin {
          tag_id: string;
          tags: {
            id: string;
            name: string;
          }[];
        }
        const tags = tagData?.flatMap((t: EquipmentTagJoin) => t.tags) || [];
        return { ...eq, tags };
      })
    );

    // Sort by localized name
    equipmentWithTags.sort((a, b) => {
      // Handle both old string format and new localized object format
      const getDisplayName = (equipment: Equipment) => {
        if (typeof equipment.name === 'string') {
          return equipment.name;
        }
        
        // Use improved localizedContent function
        const localizedName = localizedContent(equipment.name, locale);
        if (localizedName) {
          return localizedName;
        }
        
        // Fallback to English
        const englishName = localizedContent(equipment.name, Locale.English);
        if (englishName) {
          return englishName;
        }
        
        return '';
      };
      
      const nameA = getDisplayName(a);
      const nameB = getDisplayName(b);
      return nameA.localeCompare(nameB);
    });

    setEquipment(equipmentWithTags);
    setLoading(false);
  }, [selectedCategory, locale]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchEquipment();
  }, [fetchEquipment]);

  const handleCreate = async (data: Omit<Equipment, 'id' | 'created_at' | 'updated_at'>) => {
    const { tags, ...equipmentData } = data;
    const { data: newEquipment, error } = await supabase
      .from('equipment')
      .insert([equipmentData])
      .select()
      .single();

    if (error) {
      console.error('Error creating equipment:', error);
      alert('Failed to create equipment');
      return;
    }

    if (tags && tags.length > 0 && newEquipment) {
      const equipmentTags = tags.map((tag: Tag) => ({
        equipment_id: newEquipment.id,
        tag_id: tag.id,
      }));
      await supabase.from('equipment_tags').insert(equipmentTags);
    }

    setShowForm(false);
    fetchEquipment();
  };

  const handleUpdate = async (data: Omit<Equipment, 'id' | 'created_at' | 'updated_at'>) => {
    if (!editingEquipment) return;

    const { tags, ...equipmentData } = data;
    const { error } = await supabase
      .from('equipment')
      .update(equipmentData)
      .eq('id', editingEquipment.id);

    if (error) {
      console.error('Error updating equipment:', error);
      alert('Failed to update equipment');
      return;
    }

    await supabase
      .from('equipment_tags')
      .delete()
      .eq('equipment_id', editingEquipment.id);

    if (tags && tags.length > 0) {
      const equipmentTags = tags.map((tag: Tag) => ({
        equipment_id: editingEquipment.id,
        tag_id: tag.id,
      }));
      await supabase.from('equipment_tags').insert(equipmentTags);
    }

    setShowForm(false);
    setEditingEquipment(undefined);
    fetchEquipment();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this equipment?')) return;

    const { error } = await supabase.from('equipment').delete().eq('id', id);

    if (error) {
      console.error('Error deleting equipment:', error);
      alert('Failed to delete equipment');
    } else {
      fetchEquipment();
    }
  };

  const handleEdit = (equipment: Equipment) => {
    setEditingEquipment(equipment);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingEquipment(undefined);
  };

  return (
    <div>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bold text-gray-800">Equipment</h1>
          <div className="flex gap-3">
            <button
              onClick={fetchEquipment}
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
              Add Equipment
            </button>
          </div>
        </div>
        <p className="text-gray-600">Manage your equipment inventory</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 -mx-2 px-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
            selectedCategory === 'all'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-100'
          }`}
        >
          All Equipment
          <span className="ml-2 text-xs opacity-75">({categories.reduce((sum, cat) => sum + cat.count, 0)})</span>
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-100'
            }`}
          >
            {category.name}
            <span className="ml-2 text-xs opacity-75">({category.count})</span>
          </button>
        ))}        
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : equipment.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg mb-4">No equipment found</p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Add Your First Equipment
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {equipment.map((item) => (
            <EquipmentCard
              key={item.id}
              equipment={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {showForm && (
        <EquipmentForm
          equipment={editingEquipment}
          onSubmit={editingEquipment ? handleUpdate : handleCreate}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
