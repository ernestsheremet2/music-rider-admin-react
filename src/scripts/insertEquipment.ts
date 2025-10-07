import { supabase } from './supabase.js';
import { EquipmentItem, mainBD } from './myEquipments.js';

//   const getBase64Picture = (pictureUrl: string | undefined) => {
//     let base64: string = ''

//     if (pictureUrl?.trim()) {
//       fetch(pictureUrl)
//         .then(response => response.blob())
//         .then(blob => {
//           const reader = new FileReader();
//           reader.onloadend = () => {
//             base64 = reader.result as string;
//           };
//           reader.readAsDataURL(blob);
//         })
//     }

//     return base64;
//   };

async function showCategories() {
        const { data, error } = await supabase
          .from('categories')
          .select('id, name')
          .order('name', { ascending: true });

    console.log(data);
}

async function createEquipment(input: EquipmentItem) {
  try {
    // First, get the category ID
    const { data: category, error: categoryError } = await supabase
      .from('categories')
      .select('id')
      .eq('name', input.slugs?.[0] ?? '')
      .single();

    // if (categoryError || !category) {
    //   throw new Error(`Category not found: ${input.slugs?.[0]}`);
    // }

    // Insert equipment
    const { data: equipment, error: equipmentError } = await supabase
      .from('equipment')
      .insert({
        name: {
          en: input.name[0],
          ru: input.name?.[1] ?? '',
        },
        category_id: category?.id ?? '03434c3d-00ec-4461-97eb-cc5858bc6d63',
        descr: input.descr,
        picture: input.picture,
        inputs: {},
        outputs: {},
      })
      .select()
      .single();

    if (equipmentError || !equipment) {
      throw new Error(`Failed to create equipment: ${equipmentError?.message}`);
    }

    // Get tag IDs
    const { data: tags, error: tagsError } = await supabase
      .from('tags')
      .select('id')
      .in('name', input.tags ?? []);

    if (tagsError || !tags) {
      throw new Error(`Failed to fetch tags: ${tagsError?.message}`);
    }

    // Insert equipment-tag relationships
    const equipmentTags = tags.map(tag => ({
      equipment_id: equipment.id,
      tag_id: tag.id,
    }));

    const { error: linkError } = await supabase
      .from('equipment_tags')
      .insert(equipmentTags);

    if (linkError) {
      throw new Error(`Failed to link tags: ${linkError.message}`);
    }

    console.log(`Successfully created equipment: ${input.name[0]}`);
    return equipment;
  } catch (error) {
    console.error('Error creating equipment:', error);
    throw error;
  }
}

// Function to insert all equipment
async function insertAllEquipment() {
  try {
    for (const equipment of mainBD) {
      await createEquipment(equipment);
    }
    console.log('All equipment inserted successfully');
  } catch (error) {
    console.error('Failed to insert all equipment:', error);
  }
}

// Run the script
insertAllEquipment();
// showCategories();