import { supabase } from '../lib/supabase';

export const authService = {
  async loginAdmin(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) throw error;
    return data;
  },

  async logoutAdmin() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getAdminSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  async onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback);
  }
};
