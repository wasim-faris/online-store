import { supabase } from '../lib/supabase';

// Helper to normalize product data from DB format to frontend format if needed
const normalizeProduct = (p) => ({
  id: p.id,
  name: p.name,
  slug: p.slug,
  price: p.price,
  originalPrice: p.original_price,
  category: p.category,
  description: p.description,
  images: p.images || [],
  sizes: p.sizes || [],
  colors: p.colors || [],
  rating: p.rating,
  reviewCount: p.review_count,
  isNew: p.is_new,
  isFeatured: p.is_featured,
  tags: p.tags || [],
});

export const productService = {
  async getProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data.map(normalizeProduct);
  },

  async getProductById(id) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return normalizeProduct(data);
  },

  async getFeaturedProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .limit(4);
    
    if (error) throw error;
    return data.map(normalizeProduct);
  },

  async getNewArrivals() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_new', true)
      .limit(4);
    
    if (error) throw error;
    return data.map(normalizeProduct);
  },

  async getRelatedProducts(productId, limit = 4) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .neq('id', productId)
      .limit(limit);
    
    if (error) throw error;
    return data.map(normalizeProduct);
  },

  // Admin Methods
  async createProduct(productData) {
    const { data, error } = await supabase
      .from('products')
      .insert([productData])
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async updateProduct(id, updates) {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async deleteProduct(id) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
      
    if (error) throw error;
    return true;
  }
};
