import { useState } from 'react';
import { useToast } from '../../contexts/ToastContext';
import SectionTitle from '../../components/ui/SectionTitle';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

// Default guest profile — stored and retrieved from localStorage
const PROFILE_KEY = 'clouzie_guest_profile';
const defaultProfile = {
  name: 'Guest User',
  email: '',
  phone: '',
  initials: 'GU',
  memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  totalOrders: 0,
};

function loadProfile() {
  try {
    const stored = localStorage.getItem(PROFILE_KEY);
    return stored ? JSON.parse(stored) : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

function saveProfile(profile) {
  const initials = profile.name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  const updated = { ...profile, initials };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
  return updated;
}

export default function ProfileFeature() {
  const { addToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(loadProfile);
  const [originalProfile] = useState(loadProfile);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = saveProfile(profile);
    setProfile(updated);
    setEditing(false);
    addToast('Profile updated successfully');
  };

  return (
    <div className="container-custom py-12 md:py-16 max-w-3xl">
      <SectionTitle title="My Profile" />

      <div className="card-base p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-8 pb-8 border-b border-border">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-brown text-white flex items-center justify-center text-3xl font-serif flex-shrink-0">
            {profile.initials}
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="font-serif text-2xl text-text-primary mb-1">{profile.name}</h2>
            <p className="text-sm font-sans text-text-secondary mb-4">Member since {profile.memberSince}</p>
            <div className="flex items-center justify-center sm:justify-start gap-6">
              <div>
                <p className="text-xs font-sans text-text-secondary uppercase tracking-wider mb-1">Total Orders</p>
                <p className="font-sans font-medium text-lg">{profile.totalOrders}</p>
              </div>
            </div>
          </div>
          {!editing && (
            <Button variant="secondary" onClick={() => setEditing(true)}>
              Edit Profile
            </Button>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Full Name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="md:col-span-2"
              />
            </div>
            <div className="flex gap-4 justify-end mt-4">
              <Button variant="ghost" onClick={() => { setEditing(false); setProfile(originalProfile); }}>
                Cancel
              </Button>
              <Button type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-xs font-sans text-text-secondary uppercase tracking-wider mb-2">Email Address</p>
              <p className="font-sans text-text-primary">{profile.email || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-xs font-sans text-text-secondary uppercase tracking-wider mb-2">Phone Number</p>
              <p className="font-sans text-text-primary">{profile.phone || 'Not provided'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
