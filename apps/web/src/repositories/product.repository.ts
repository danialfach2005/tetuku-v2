import { supabase } from '../lib/supabase';

export const ProductRepository = {
  async getProductById(productId: string) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', productId)
      .single();

    if (error) {
      console.error('Error fetching product:', error);
      return null;
    }

    return data;
  },

  async getAllProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('popularity', { ascending: false });
      
    if (error) {
      console.error('Error fetching all products:', error);
      return [];
    }
    
    return data;
  }
};
