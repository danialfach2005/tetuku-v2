import { supabase } from '../lib/supabase';
import { Database } from '../lib/database.types';

type ClickInsert = Database['public']['Tables']['clicks']['Insert'];

export const TrackingRepository = {
  async logClick(clickData: ClickInsert) {
    const { data, error } = await supabase
      .from('clicks')
      .insert(clickData)
      .select('id')
      .single();

    if (error) {
      console.error('Error logging click:', error);
      throw new Error('Failed to log click');
    }

    return data;
  },

  async getRecentClicksByIp(ipHash: string, limit = 10) {
    const { data, error } = await supabase
      .from('clicks')
      .select('*')
      .eq('ip_hash', ipHash)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching recent clicks:', error);
      return [];
    }

    return data;
  }
};
