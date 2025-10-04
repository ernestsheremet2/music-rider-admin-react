import { Equipment } from './supabase';
import { localizedContent } from './locales';
import { Locale } from './locales';

/**
 * Debug utility to help identify equipment name format issues
 */
export const debugEquipmentName = (equipment: Equipment, locale: Locale = Locale.English) => {
  console.log('=== Equipment Name Debug ===');
  console.log('Equipment ID:', equipment.id);
  console.log('Name type:', typeof equipment.name);
  console.log('Name value:', equipment.name);
  
  if (typeof equipment.name === 'string') {
    console.log('✅ String format detected');
    console.log('String value:', equipment.name);
  } else if (equipment.name && typeof equipment.name === 'object') {
    console.log('✅ Object format detected');
    console.log('Object keys:', Object.keys(equipment.name));
    console.log('English name:', equipment.name[Locale.English]);
    console.log('Russian name:', equipment.name[Locale.Russian]);
    
    const localizedName = localizedContent(equipment.name, locale);
    console.log(`Localized name for ${locale}:`, localizedName);
  } else {
    console.log('❌ Invalid name format');
  }
  console.log('========================');
};

/**
 * Test function to validate equipment name handling
 */
export const testEquipmentNameHandling = () => {
  console.log('Testing equipment name handling...');
  
  // Test with string format (old)
  const oldFormatEquipment: Partial<Equipment> = {
    id: 'test-1',
    name: 'Test Equipment' as any,
  };
  debugEquipmentName(oldFormatEquipment as Equipment);
  
  // Test with object format (new)
  const newFormatEquipment: Partial<Equipment> = {
    id: 'test-2',
    name: {
      [Locale.English]: 'Test Equipment',
      [Locale.Russian]: 'Тестовое оборудование',
    },
  };
  debugEquipmentName(newFormatEquipment as Equipment);
  debugEquipmentName(newFormatEquipment as Equipment, Locale.Russian);
  
  // Test with partial object format
  const partialFormatEquipment: Partial<Equipment> = {
    id: 'test-3',
    name: {
      [Locale.English]: 'Test Equipment',
      [Locale.Russian]: '',
    },
  };
  debugEquipmentName(partialFormatEquipment as Equipment);
  debugEquipmentName(partialFormatEquipment as Equipment, Locale.Russian);
};
