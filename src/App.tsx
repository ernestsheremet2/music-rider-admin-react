import { useState, useEffect } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { supabase, Equipment } from './lib/supabase';
import EquipmentCard from './components/EquipmentCard';
import EquipmentForm from './components/EquipmentForm';

function App() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | undefined>();

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('equipment')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching equipment:', error);
    } else {
      setEquipment(data || []);
    }
    setLoading(false);
  };

  const handleCreate = async (data: Omit<Equipment, 'id' | 'created_at' | 'updated_at'>) => {
    const { error } = await supabase.from('equipment').insert([data]);

    if (error) {
      console.error('Error creating equipment:', error);
      alert('Failed to create equipment');
    } else {
      setShowForm(false);
      fetchEquipment();
    }
  };

  const handleUpdate = async (data: Omit<Equipment, 'id' | 'created_at' | 'updated_at'>) => {
    if (!editingEquipment) return;

    const { error } = await supabase
      .from('equipment')
      .update(data)
      .eq('id', editingEquipment.id);

    if (error) {
      console.error('Error updating equipment:', error);
      alert('Failed to update equipment');
    } else {
      setShowForm(false);
      setEditingEquipment(undefined);
      fetchEquipment();
    }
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-4xl font-bold text-gray-800">Equipment Admin Panel</h1>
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
          <div className="space-y-3">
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
    </div>
  );
}

export default App;
