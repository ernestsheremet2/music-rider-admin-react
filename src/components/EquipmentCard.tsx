import { CreditCard as Edit, Trash2, ArrowRightCircle, ArrowLeftCircle } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Equipment } from '../lib/supabase';
import { useLocale } from '../lib/locale-context';
import { localizedContent } from '../lib/locales';

type EquipmentCardProps = {
  equipment: Equipment;
  onEdit: (equipment: Equipment) => void;
  onDelete: (id: string) => void;
};

export default function EquipmentCard({ equipment, onEdit, onDelete }: EquipmentCardProps) {
  const { locale } = useLocale();
  const iconName = equipment.icon || 'Box';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[iconName];
  // Handle both old string format and new localized object format
  const getDisplayName = () => {
    if (typeof equipment.name === 'string') {
      return equipment.name;
    }
    
    // Use improved localizedContent function
    const localizedName = localizedContent(equipment.name, locale);
    if (localizedName) {
      return localizedName;
    }
    
    return 'Unnamed Equipment';
  };
  const displayName = getDisplayName();

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <div className="flex items-center gap-6 p-4">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
          {equipment.picture ? (
            <img
              src={equipment.picture}
              alt={displayName}
              className="w-full h-full object-cover"
            />
          ) : IconComponent ? (
            <IconComponent size={40} className="text-blue-600" strokeWidth={1.5} />
          ) : (
            <Icons.Box size={40} className="text-gray-400" strokeWidth={1.5} />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-800 mb-1">{displayName}</h3>
          {equipment.descr && (
            <p className="text-gray-600 text-sm line-clamp-1 mb-2">{equipment.descr}</p>
          )}
          {equipment.tags && equipment.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {equipment.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}
        </div>

          <div className="flex flex-col gap-2 flex-shrink-0">
            <div className="flex items-center gap-2">
              <ArrowRightCircle size={18} className="text-green-600" />
                  <span className="font-medium text-gray-700">{equipment.inputs}</span>
                  <span className="text-gray-500 text-sm">in</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowLeftCircle size={18} className="text-blue-600" />
                  <span className="font-medium text-gray-700">{equipment.outputs}</span>
                  <span className="text-gray-500 text-sm">out</span>
            </div>
          </div>        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(equipment)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Edit size={16} />
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button
            onClick={() => onDelete(equipment.id)}
            className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
