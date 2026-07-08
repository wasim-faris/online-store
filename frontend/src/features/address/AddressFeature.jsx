import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, MapPin } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';

const ADDRESSES_KEY = 'clouzie_guest_addresses';

function loadAddresses() {
  try {
    const stored = localStorage.getItem(ADDRESSES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function persistAddresses(addresses) {
  localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
}

export default function AddressFeature() {
  const { addToast } = useToast();
  const [addresses, setAddresses] = useState(loadAddresses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const defaultForm = { label: '', name: '', phone: '', address: '', city: '', province: '', postalCode: '', country: '', isDefault: false };
  const [form, setForm] = useState(defaultForm);

  const updateAddresses = (next) => {
    setAddresses(next);
    persistAddresses(next);
  };

  const handleOpenModal = (addr = null) => {
    if (addr) {
      setForm(addr);
      setEditingId(addr.id);
    } else {
      setForm(defaultForm);
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateAddresses(addresses.map(a => a.id === editingId ? { ...form, id: editingId } : a));
      addToast('Address updated successfully');
    } else {
      updateAddresses([...addresses, { ...form, id: Date.now().toString() }]);
      addToast('Address added successfully');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    updateAddresses(addresses.filter(a => a.id !== id));
    addToast('Address removed', 'info');
  };

  const handleSetDefault = (id) => {
    updateAddresses(addresses.map(a => ({ ...a, isDefault: a.id === id })));
    addToast('Default address updated');
  };

  return (
    <div className="container-custom py-12 md:py-16 max-w-5xl">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
        <SectionTitle title="Address Book" />
        <Button onClick={() => handleOpenModal()} className="flex items-center gap-2">
          <Plus size={16} /> Add New Address
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-16 card-base">
          <MapPin size={32} className="mx-auto text-brown-light mb-4" />
          <p className="font-serif text-xl text-text-primary mb-2">No addresses saved</p>
          <p className="text-sm font-sans text-text-secondary">Add an address for faster checkout.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {addresses.map((addr) => (
              <motion.div
                key={addr.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                layout
                className={`card-base p-6 flex flex-col h-full border-2 transition-colors ${addr.isDefault ? 'border-brown' : 'border-transparent'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <h3 className="font-sans font-medium text-text-primary">{addr.label}</h3>
                    {addr.isDefault && <Badge variant="new">Default</Badge>}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleOpenModal(addr)} className="text-text-secondary hover:text-brown transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(addr.id)} className="text-text-secondary hover:text-error transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 text-sm font-sans text-text-secondary flex flex-col gap-1 mb-6">
                  <p className="text-text-primary font-medium">{addr.name}</p>
                  <p>{addr.address}</p>
                  <p>{addr.city}, {addr.province} {addr.postalCode}</p>
                  <p>{addr.country}</p>
                  <p className="mt-2">{addr.phone}</p>
                </div>

                {!addr.isDefault && (
                  <button
                    onClick={() => handleSetDefault(addr.id)}
                    className="text-sm font-sans font-medium text-brown hover:text-brown-dark transition-colors self-start underline underline-offset-2"
                  >
                    Set as Default
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Address' : 'Add New Address'}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input label="Address Label (e.g. Home, Office)" value={form.label} onChange={e => setForm({...form, label: e.target.value})} required />
          <div className="grid grid-cols-2 gap-5">
            <Input label="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="col-span-2" />
            <Input label="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required className="col-span-2" />
            <Input label="Street Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} required className="col-span-2" />
            <Input label="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} required />
            <Input label="State / Province" value={form.province} onChange={e => setForm({...form, province: e.target.value})} required />
            <Input label="Postal Code" value={form.postalCode} onChange={e => setForm({...form, postalCode: e.target.value})} required />
            <Input label="Country" value={form.country} onChange={e => setForm({...form, country: e.target.value})} required />
          </div>
          <label className="flex items-center gap-3 cursor-pointer group mt-2">
            <input type="checkbox" checked={form.isDefault} onChange={e => setForm({...form, isDefault: e.target.checked})} className="w-4 h-4 accent-brown" />
            <span className="text-sm font-sans text-text-secondary group-hover:text-text-primary transition-colors">Set as default address</span>
          </label>
          <div className="flex gap-4 justify-end mt-4 pt-4 border-t border-border">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Address</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
