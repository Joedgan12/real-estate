'use client';

import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';
import { useState } from 'react';

export default function SettingsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: user?.email || '',
    phone: '+254712345678',
    location: 'Nairobi, Kenya',
    bio: 'Real estate investor and property owner',
    preferredLanguage: 'English',
    timezone: 'East Africa Time (UTC+3)',
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    propertyAlerts: true,
    offerUpdates: true,
    maintenanceAlerts: true,
    marketingEmails: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNotificationChange = (key: string) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save
    setTimeout(() => {
      setIsSaving(false);
      setIsEditing(false);
    }, 1000);
  };

  return (
    <>
      <main className="min-h-screen bg-surface pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-headline text-on-surface mb-2">Settings</h1>
            <p className="text-on-surface-variant text-lg">Manage your account and preferences</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-outline overflow-x-auto">
            {[
              { id: 'profile', label: 'Profile', icon: 'person' },
              { id: 'notifications', label: 'Notifications', icon: 'notifications' },
              { id: 'security', label: 'Security', icon: 'security' },
              { id: 'privacy', label: 'Privacy', icon: 'privacy_tip' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-semibold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-base">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Picture */}
              <div className="bg-surface-container rounded-lg border border-outline p-8">
                <h2 className="text-xl font-headline text-on-surface mb-6">Profile Picture</h2>

                <div className="flex items-end gap-6">
                  <div className="w-24 h-24 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-3xl">
                    {formData.firstName.charAt(0)}
                  </div>

                  <div>
                    <p className="text-on-surface-variant text-sm mb-2">
                      JPG, PNG or GIF (Max 5MB)
                    </p>
                    <div className="flex gap-3">
                      <button className="px-6 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow">
                        Upload Photo
                      </button>
                      <button className="px-6 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-surface-container rounded-lg border border-outline p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-headline text-on-surface">Personal Information</h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-4 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-base">edit</span>
                    {isEditing ? 'Cancel' : 'Edit'}
                  </button>
                </div>

                {isEditing ? (
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-on-surface mb-2">First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-on-surface mb-2">Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-on-surface mb-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-on-surface mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-on-surface mb-2">Location</label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-on-surface mb-2">Bio</label>
                        <textarea
                          name="bio"
                          value={formData.bio}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-on-surface mb-2">Preferred Language</label>
                        <select
                          name="preferredLanguage"
                          value={formData.preferredLanguage}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        >
                          <option>English</option>
                          <option>Swahili</option>
                          <option>French</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-on-surface mb-2">Timezone</label>
                        <select
                          name="timezone"
                          value={formData.timezone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-outline bg-surface text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        >
                          <option>East Africa Time (UTC+3)</option>
                          <option>UTC</option>
                          <option>GMT+2</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={isSaving}
                      className="px-6 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-on-surface-variant font-semibold">First Name</p>
                      <p className="text-on-surface font-semibold mt-1">{formData.firstName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-on-surface-variant font-semibold">Last Name</p>
                      <p className="text-on-surface font-semibold mt-1">{formData.lastName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-on-surface-variant font-semibold">Email</p>
                      <p className="text-on-surface font-semibold mt-1">{formData.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-on-surface-variant font-semibold">Phone</p>
                      <p className="text-on-surface font-semibold mt-1">{formData.phone}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm text-on-surface-variant font-semibold">Location</p>
                      <p className="text-on-surface font-semibold mt-1">{formData.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="bg-surface-container rounded-lg border border-outline p-8">
              <h2 className="text-xl font-headline text-on-surface mb-6">Notification Preferences</h2>

              <div className="space-y-6">
                {[
                  {
                    key: 'emailNotifications',
                    title: 'Email Notifications',
                    description: 'Receive important updates via email',
                  },
                  {
                    key: 'smsNotifications',
                    title: 'SMS Notifications',
                    description: 'Get urgent alerts via SMS',
                  },
                  {
                    key: 'propertyAlerts',
                    title: 'Property Alerts',
                    description: 'New properties matching your criteria',
                  },
                  {
                    key: 'offerUpdates',
                    title: 'Offer Updates',
                    description: 'Notifications on your offers and counteroffers',
                  },
                  {
                    key: 'maintenanceAlerts',
                    title: 'Maintenance Alerts',
                    description: 'Updates on property maintenance and repairs',
                  },
                  {
                    key: 'marketingEmails',
                    title: 'Marketing Emails',
                    description: 'Promotional and marketing communications',
                  },
                ].map((notif) => (
                  <div key={notif.key} className="flex items-center justify-between p-4 border border-outline rounded-lg hover:bg-surface transition-colors">
                    <div>
                      <p className="font-semibold text-on-surface">{notif.title}</p>
                      <p className="text-sm text-on-surface-variant">{notif.description}</p>
                    </div>
                    <button
                      onClick={() => handleNotificationChange(notif.key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        notifications[notif.key as keyof typeof notifications] ? 'bg-primary' : 'bg-outline'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications[notif.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <button className="mt-8 px-6 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow">
                Save Preferences
              </button>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="bg-surface-container rounded-lg border border-outline p-8">
                <h2 className="text-xl font-headline text-on-surface mb-6">Password & Security</h2>

                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-on-surface mb-2">Change Password</p>
                    <p className="text-sm text-on-surface-variant mb-4">
                      Update your password to keep your account secure
                    </p>
                    <button className="px-6 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors">
                      Change Password
                    </button>
                  </div>

                  <div className="border-t border-outline pt-4">
                    <p className="font-semibold text-on-surface mb-2">Two-Factor Authentication</p>
                    <p className="text-sm text-on-surface-variant mb-4">
                      Add an extra layer of security to your account
                    </p>
                    <button className="px-6 py-2 bg-primary text-on-primary rounded font-semibold hover:shadow-md transition-shadow">
                      Enable 2FA
                    </button>
                  </div>

                  <div className="border-t border-outline pt-4">
                    <p className="font-semibold text-on-surface mb-2">Active Sessions</p>
                    <p className="text-sm text-on-surface-variant mb-4">
                      Manage devices that have access to your account
                    </p>
                    <button className="px-6 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors">
                      View Sessions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="bg-surface-container rounded-lg border border-outline p-8">
              <h2 className="text-xl font-headline text-on-surface mb-6">Privacy Settings</h2>

              <div className="space-y-6">
                <div className="p-4 border border-outline rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-on-surface">Profile Visibility</p>
                      <p className="text-sm text-on-surface-variant mt-1">Who can see your profile</p>
                    </div>
                    <select className="px-3 py-1 rounded border border-outline bg-surface text-on-surface text-sm">
                      <option>Public</option>
                      <option>Registered Users Only</option>
                      <option>Private</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 border border-outline rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-on-surface">Activity Status</p>
                      <p className="text-sm text-on-surface-variant mt-1">Show when you're online</p>
                    </div>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-outline transition-colors">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                    </button>
                  </div>
                </div>

                <div className="p-4 border border-outline rounded-lg">
                  <div>
                    <p className="font-semibold text-on-surface mb-2">Download Your Data</p>
                    <p className="text-sm text-on-surface-variant mb-4">
                      Get a copy of your account data in a portable format
                    </p>
                    <button className="px-6 py-2 border border-outline text-on-surface rounded font-semibold hover:bg-surface transition-colors">
                      Download Data
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-error/10 border border-error/30 rounded-lg">
                  <p className="font-semibold text-error mb-2">Delete Account</p>
                  <p className="text-sm text-error/80 mb-4">
                    Permanently delete your account and all associated data
                  </p>
                  <button className="px-6 py-2 bg-error text-white rounded font-semibold hover:shadow-md transition-shadow">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
