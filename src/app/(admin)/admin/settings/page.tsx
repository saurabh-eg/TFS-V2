"use client";

import { useEffect, useState } from "react";
import { Save, Bell, Lock, Globe, BarChart3 } from "lucide-react";
import { getAdminAuthHeaders } from "@/lib/admin/client";

interface AdminSettings {
  siteName: string;
  siteDescription: string;
  email: string;
  phone: string;
  address: string;
  timezone: string;
  notifications: boolean;
  emailNotifications: boolean;
  twoFactorAuth: boolean;
  statsProjects: number;
  statsSatisfaction: number;
  statsExperience: number;
  statsTeam: number;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<AdminSettings | null>(null);

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadSettings = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/admin/settings", {
          headers: getAdminAuthHeaders(),
        });
        const payload = await response.json();

        if (!response.ok || !payload.success) {
          throw new Error(payload.message || "Failed to load settings");
        }

        if (active) {
          setSettings(payload.data);
        }
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Failed to load settings");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadSettings();

    return () => {
      active = false;
    };
  }, []);

  const handleSave = async () => {
    if (!settings) {
      return;
    }

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: getAdminAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify(settings),
      });
      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Failed to save settings");
      }

      setSettings(payload.data);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 3000);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Failed to save settings");
    }
  };

  if (loading || !settings) {
    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <p className="text-[#999996] text-sm mt-1">Manage your account and site settings</p>
        </div>
        <div className="px-6 py-10 bg-[#0a0a0a] border border-[#282926] rounded-xl text-[#999996]">
          Loading settings…
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="text-[#999996] text-sm mt-1">Manage your account and site settings</p>
      </div>

      {saved && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400">
          Settings saved successfully!
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
          {error}
        </div>
      )}

      {/* General Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-6">
          <Globe className="w-5 h-5 text-[#EB7416]" />
          <h3 className="text-xl font-semibold text-white">General Settings</h3>
        </div>
        <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Site Name</label>
            <input
              type="text"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Site Description</label>
            <textarea
              value={settings.siteDescription}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416] resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Timezone</label>
            <select
              value={settings.timezone}
              onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            >
              <option value="UTC-8">UTC-8 (Pacific Time)</option>
              <option value="UTC-5">UTC-5 (Eastern Time)</option>
              <option value="UTC">UTC (London)</option>
              <option value="UTC+1">UTC+1 (Europe)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-white">Contact Information</h3>
        <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Email Address</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Phone Number</label>
            <input
              type="tel"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
        </div>
      </div>

      {/* Statistics Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-[#EB7416]" />
          <h3 className="text-xl font-semibold text-white">Statistics Management</h3>
        </div>
        <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Projects Completed</label>
            <input
              type="number"
              value={settings.statsProjects ?? 0}
              onChange={(e) => setSettings({ ...settings, statsProjects: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Client Satisfaction (%)</label>
            <input
              type="number"
              value={settings.statsSatisfaction ?? 0}
              onChange={(e) => setSettings({ ...settings, statsSatisfaction: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Years Experience</label>
            <input
              type="number"
              value={settings.statsExperience ?? 0}
              onChange={(e) => setSettings({ ...settings, statsExperience: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#bcbdb9] mb-2">Team Members</label>
            <input
              type="number"
              value={settings.statsTeam ?? 0}
              onChange={(e) => setSettings({ ...settings, statsTeam: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 bg-[#1a1a1a] border border-[#282926] rounded-lg text-white focus:outline-none focus:border-[#EB7416]"
            />
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-6">
          <Bell className="w-5 h-5 text-[#EB7416]" />
          <h3 className="text-xl font-semibold text-white">Notifications</h3>
        </div>
        <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Push Notifications</p>
              <p className="text-[#999996] text-sm">Receive in-app notifications</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
              className="w-5 h-5 accent-[#EB7416]"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Email Notifications</p>
              <p className="text-[#999996] text-sm">Receive email updates</p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
              className="w-5 h-5 accent-[#EB7416]"
            />
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-6">
          <Lock className="w-5 h-5 text-[#EB7416]" />
          <h3 className="text-xl font-semibold text-white">Security</h3>
        </div>
        <div className="bg-[#0a0a0a] border border-[#282926] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Two-Factor Authentication</p>
              <p className="text-[#999996] text-sm">Add extra security to your account</p>
            </div>
            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={(e) => setSettings({ ...settings, twoFactorAuth: e.target.checked })}
              className="w-5 h-5 accent-[#EB7416]"
            />
          </div>
          <button className="w-full mt-4 px-4 py-2 border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
            Change Password
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-[#EB7416] text-black font-semibold rounded-lg hover:bg-[#FF8C2E] transition-colors"
        >
          <Save className="w-5 h-5" />
          Save Changes
        </button>
        <button className="px-6 py-3 bg-[#0a0a0a] border border-[#282926] rounded-lg text-[#bcbdb9] hover:border-[#EB7416] transition-colors">
          Cancel
        </button>
      </div>
    </div>
  );
}
