import { supabase } from '@/lib/supabase';
import { EquipmentMarker } from '@/types/equipment';

// Define category name to marker mapping
const categoryToMarker: { [key: string]: EquipmentMarker } = {
  'equipment': EquipmentMarker.DEVICE,
  'monitor': EquipmentMarker.MONITOR,
  'microphone': EquipmentMarker.SIGNAL,
  'extra': EquipmentMarker.EXTRA,
  'stand': EquipmentMarker.STAND,
  'connector': EquipmentMarker.CONNECTOR
};

export const updateEquipments = async () => {
    // Fetch all categories
    const { data: categoriesData, error: categoriesError } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (categoriesError) {
        console.error('Error fetching categories:', categoriesError);
        return;
    }

    // Create a map of category ID to category name
    const categoryMap = new Map(
        categoriesData?.map(category => [category.id, category.name.toLowerCase()])
    );

    // Fetch all equipment
    const { data: equipments, error: equipmentsError } = await supabase
      .from('equipment')
      .select('id, category_id');

    if (equipmentsError) {
        console.error('Error fetching equipments:', equipmentsError);
        return;
    }

    console.log('Starting equipment updates...');
    let successCount = 0;
    let errorCount = 0;

    // Update each equipment item
    for (const equipment of (equipments || [])) {
        const categoryName = categoryMap.get(equipment.category_id)?.toLowerCase();
        if (!categoryName) {
            console.warn(`Category not found for equipment ${equipment.id}`);
            continue;
        }

        // Get marker based on category name
        let marker = categoryToMarker[categoryName] || EquipmentMarker.EXTRA;

        // Update the equipment with the new marker
        const { error: updateError } = await supabase
            .from('equipment')
            .update({ marker })
            .eq('id', equipment.id);

        if (updateError) {
            console.error(`Error updating equipment ${equipment.id}:`, updateError);
            errorCount++;
        } else {
            successCount++;
            console.log(`Updated equipment ${equipment.id} with marker ${marker}`);
        }
    }

    console.log('Update complete!');
    console.log(`Successfully updated: ${successCount} items`);
    console.log(`Failed updates: ${errorCount} items`);
}