import { supabase } from '../lib/supabase';

export const orderService = {
  async createOrder(orderData) {
    const { data, error } = await supabase
      .from('orders')
      .insert([
        {
          customer_name: orderData.name,
          phone: orderData.phone,
          address: orderData.address,
          city: orderData.city,
          province: orderData.province,
          postal_code: orderData.postalCode,
          country: orderData.country,
          items: orderData.items, // Assuming JSONB column for items
          total: orderData.total,
          status: 'Processing', // default status
        }
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data.map(o => ({
      id: o.id,
      date: o.created_at,
      status: o.status,
      total: o.total,
      items: o.items || [],
      deliveredDate: o.delivered_date,
      trackingNumber: o.tracking_number,
    }));
  },

  // Admin Methods
  async getOrderById(id) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  async updateOrderStatus(id, status) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};
