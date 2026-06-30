import React, { useState } from "react";
import { Shield, Sparkles, Building2, User, Key, Eye, EyeOff } from "lucide-react";
import { UserRole, UserProfile } from "../types";

interface AuthViewProps {
  onLoginSuccess: (userProfile: UserProfile) => void;
}

export default function AuthView({ onLoginSuccess }: AuthViewProps) {
  const [email, setEmail] = useState("admin@metropolis.gov");
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const handleLoginForRole = (role: UserRole) => {
    if (role === "City Admin") {
      onLoginSuccess({
        id: "U-101",
        uid: "U-101",
        name: "Director Sarah Vance",
        email: "sarah.vance@metropolis.gov",
        role: "City Admin",
        phone: "+1 (555) 901-2026",
        organization: "Metropolis Municipal Authority"
      });
    } else if (role === "Department Manager") {
      onLoginSuccess({
        id: "U-102",
        uid: "U-102",
        name: "Manager Robert Chen",
        email: "robert.chen@metropolis.gov",
        role: "Department Manager",
        phone: "+1 (555) 901-3026",
        department: "Water",
        organization: "Metropolis Municipal Authority"
      });
    } else {
      onLoginSuccess({
        id: "U-103",
        uid: "U-103",
        name: "Officer Dave Martinez",
        email: "dave.martinez@metropolis.gov",
        role: "Field Officer",
        phone: "+1 (555) 901-4026",
        department: "Road",
        organization: "Metropolis Municipal Authority"
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLoginForRole("City Admin");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Very clean & subtle mesh background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#22C55E_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 text-center">
        <div className="flex justify-center items-center gap-2.5">
          <div className="w-8 h-8 bg-[#22C55E] rounded-lg flex items-center justify-center text-white shadow-sm">
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            CommunityHero <span className="text-[#22C55E]">AI</span>
          </span>
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-slate-900 tracking-tight">
          Civic Intelligence Command
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Metropolis Municipal Service Authority Portal
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="bg-[#F8FAFC] py-8 px-4 border border-slate-100 rounded-2xl sm:px-10 shadow-sm">
          {!isForgot ? (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Municipal Email Address
                </label>
                <div className="mt-1.5 relative rounded-md">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 bg-white border border-slate-200/80 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#22C55E] text-xs transition-all"
                    placeholder="officer@metropolis.gov"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Access Password
                </label>
                <div className="mt-1.5 relative rounded-md">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Key className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-10 py-2 bg-white border border-slate-200/80 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#22C55E] text-xs transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    defaultChecked
                    className="h-3.5 w-3.5 text-[#22C55E] focus:ring-[#22C55E] border-slate-200 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-xs text-slate-500">
                    Keep terminal active
                  </label>
                </div>

                <div className="text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgot(true);
                      setForgotSent(false);
                    }}
                    className="font-medium text-[#22C55E] hover:underline underline-offset-4"
                  >
                    Forgot Keycard?
                  </button>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 bg-[#22C55E] hover:bg-[#1ebd54] text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  AUTHENTICATE CREDENTIALS
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-sm font-semibold text-slate-800">Keycard Decryption Bridge</h3>
                <p className="text-[11px] text-slate-500 mt-1">
                  Enter your administrative email address to reset credential indices.
                </p>
              </div>

              {forgotSent ? (
                <div className="text-center py-4 bg-green-50/50 rounded-xl border border-green-100 p-4">
                  <Sparkles className="w-6 h-6 text-[#22C55E] mx-auto mb-2" />
                  <p className="text-xs font-medium text-slate-800">Administrative Link Dispatched</p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Check your municipal inbox for verification logs.
                  </p>
                  <button
                    onClick={() => setIsForgot(false)}
                    className="mt-4 text-xs font-semibold text-[#22C55E] hover:underline underline-offset-4"
                  >
                    Return to Authentication
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Municipal Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="mt-1.5 block w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#22C55E] text-xs transition-all"
                      placeholder="e.g. officer@metropolis.gov"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setIsForgot(false)}
                      className="w-1/2 py-2 border border-slate-200 rounded-xl text-slate-500 text-xs font-medium bg-white hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => setForgotSent(true)}
                      className="w-1/2 py-2 bg-[#22C55E] text-white rounded-xl text-xs font-semibold hover:bg-[#1ebd54] transition-colors"
                    >
                      Request Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quick Sandbox Role Bypass Switcher */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="text-center mb-3">
              <span className="px-2.5 py-0.5 bg-slate-100 text-slate-500 rounded-full text-[9px] font-semibold tracking-wider uppercase">
                SANDBOX BYPASS PANEL
              </span>
              <p className="text-[10px] text-slate-400 mt-1.5">
                Click any role below to bypass and test specific dashboard access permissions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleLoginForRole("City Admin")}
                className="flex items-center gap-3 p-2.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200/60 text-left transition-all group cursor-pointer w-full"
              >
                <div className="p-1.5 bg-green-50 text-[#22C55E] rounded-lg shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-800">City Admin (Command-Center)</div>
                  <div className="text-[9px] text-slate-400">Total city overview, AI dispatch, map analytics</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleLoginForRole("Department Manager")}
                className="flex items-center gap-3 p-2.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200/60 text-left transition-all group cursor-pointer w-full"
              >
                <div className="p-1.5 bg-sky-50 text-[#0EA5E9] rounded-lg shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-800">Department Manager (Water / Roads)</div>
                  <div className="text-[9px] text-slate-400">Manage SLA response times, resource loading</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleLoginForRole("Field Officer")}
                className="flex items-center gap-3 p-2.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200/60 text-left transition-all group cursor-pointer w-full"
              >
                <div className="p-1.5 bg-amber-50 text-amber-500 rounded-lg shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-slate-800">Field Officer (Mobile Operations)</div>
                  <div className="text-[9px] text-slate-400">View assigned tasks, update timeline</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
