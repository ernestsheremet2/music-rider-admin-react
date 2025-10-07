import { supabase } from '@/lib/supabase';
import { myBD } from './my-old-bd';
import { Locale } from '@/types';

const handlePictureUrlSet = async (pictureUrl: string): Promise<string> => {
  let base64: string = '';

  if (pictureUrl.trim()) {
    try {
      // Use a CORS proxy service
      const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
      const response = await fetch(proxyUrl + pictureUrl, {
        headers: {
          'Origin': 'http://localhost:5173',
          'X-Requested-With': 'XMLHttpRequest'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      base64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Error fetching image:', error);
      console.log('Failed URL:', pictureUrl);
    }
  }

  return base64;
};

export const updateEquipments = async () => {
    const { data: equipments, error: equipmentsError } = await supabase
      .from('equipment')
      .select('id, name, picture');

    if (equipmentsError) {
        console.error('Error fetching equipments:', equipmentsError);
        return;
    }

    console.log('Starting equipment updates...');
    let successCount = 0;
    let errorCount = 0;

    // Update each equipment item
    for (const equipment of (equipments || [])) {
        const url = myBD.find(item => item.name[0] === equipment.name[Locale.English])?.picture;

        if(!url) {
            continue;
        }

        console.log(url)
        const pictureBase64 = await handlePictureUrlSet(url);
        console.log(pictureBase64);

        if (!pictureBase64) {
            continue;
        }

        // Update the equipment with the new marker
        const { error: updateError } = await supabase
            .from('equipment')
            .update({ picture: pictureBase64 })
            .eq('id', equipment.id);

        if (updateError) {
            console.error(`Error updating equipment ${equipment.id}:`, updateError);
            errorCount++;
        } else {
            successCount++;
            console.log(`Updated equipment ${equipment.id} with base64 picture`);
        }
    }

    console.log('Update complete!');
    console.log(`Successfully updated: ${successCount} items`);
    console.log(`Failed updates: ${errorCount} items`);
}
