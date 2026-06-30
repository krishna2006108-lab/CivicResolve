import React, { useState } from "react";
import { 
  Settings, 
  User, 
  Bell, 
  Key, 
  ShieldAlert, 
  Check, 
  Database,
  RefreshCw,
  Clock
} from "lucide-react";
import { UserProfile } from "../types";

interface SettingsViewProps {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  onResetDatabase: () => void;
}

export default function SettingsView({
  profile,
  setProfile,
  onResetDatabase
}: SettingsViewProps) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone || "+1 (555) 901-2026");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showKeys, setShowKeys] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({
      ...profile,
      name,
      email,
      phone
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Profile Form */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm col-span-2 space-y-6">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
          <User className="w-4 h-4 text-slate-500" />
          <span>Operator profile Credentials</span>
        </h3>

        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Metropolitan Email</label>
              <input
                type="email"
                value={email}
                className="mt-1.5 block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 text-xs cursor-not-allowed"
                disabled
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Emergency Dispatch Telephone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-slate-50">
            {saveSuccess ? (
              <span className="text-xs text-emerald-600 flex items-center gap-1 font-semibold">
                <Check className="w-4 h-4 stroke-[3]" />
                <span>SLA Operator Synced Successfully</span>
              </span>
            ) : (
              <span className="text-[10px] text-slate-400">Change permissions via Sandbox Role triggers in Sidebar.</span>
            )}

            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
            >
              Update Credentials
            </button>
          </div>
        </form>
      </div>

      {/* Database control & API status */}
      <div className="space-y-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
            <Database className="w-4 h-4 text-slate-500" />
            <span>Operational Databases</span>
          </h3>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Resetting sandbox memory wipes all simulated report triggers and restores original mock datasets.
          </p>

          <button
            onClick={() => {
              onResetDatabase();
              alert("Sandbox memory completely purged and re-seeded to default profiles.");
            }}
            className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/15 text-red-600 border border-red-200 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Hard Reset Sandbox Records</span>
          </button>
        </div>

        {/* Secret Keys Mock card */}
        <div className="bg-slate-950 text-white p-5 rounded-2xl border border-slate-800 shadow-lg space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Key className="w-4 h-4 text-slate-400" />
            <span>Municipal Secrets Control</span>
          </h3>

          <div className="space-y-3.5 text-xs">
            <div>
              <span className="block text-[8px] font-mono text-slate-500 uppercase">SERVER SIDE KEY LOADED</span>
              <div className="flex justify-between items-center mt-1 bg-slate-900 p-2 rounded-lg border border-slate-800">
                <span className="font-mono text-[10px]">
                  {showKeys ? "GEMINI_API_KEY_LOADED_OK" : "••••••••••••••••••••••••••••••••"}
                </span>
                <button
                  onClick={() => setShowKeys(!showKeys)}
                  className="text-[9px] font-bold text-emerald-400"
                >
                  {showKeys ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[10px] text-slate-400 bg-white/5 p-2 rounded border border-white/10">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Dev Server binding: 0.0.0.0:3000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
