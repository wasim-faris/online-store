import { supabase } from '../lib/supabase';

export const storageService = {
  async uploadProductImage(file, fileName) {
    const { data, error } = await supabase.storage
      .from('products')
      .upload(`images/${fileName}`, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) throw error;
    return data.path;
  },

  getProductImageUrl(path) {
    const { data } = supabase.storage
      .from('products')
      .getPublicUrl(path);
    
    return data.publicUrl;
  }
};
