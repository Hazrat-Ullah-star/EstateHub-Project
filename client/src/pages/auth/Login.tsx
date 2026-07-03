import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { getRoleDashboard } from '../../utils/auth';

// Role definitions with icons and descriptions
const ROLES = [
  {
    value: 'ADMIN',
    label: 'Admin',
    icon: 'admin_panel_settings',
    description: 'Platform management & oversight',
    gradient: 'from-violet-600 to-purple-700',
    bg: 'bg-violet-50',
    border: 'border-violet-300',
    selected: 'bg-gradient-to-br from-violet-600 to-purple-700 text-white border-violet-600',
    hover: 'hover:border-violet-300 hover:bg-violet-50/50',
  },
  {
    value: 'AGENT',
    label: 'Agent',
    icon: 'real_estate_agent',
    description: 'Manage listings & client leads',
    gradient: 'from-blue-600 to-indigo-700',
    bg: 'bg-blue-50',
    border: 'border-blue-300',
    selected: 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-blue-600',
    hover: 'hover:border-blue-300 hover:bg-blue-50/50',
  },
  {
    value: 'OWNER',
    label: 'Property Owner',
    icon: 'home_work',
    description: 'List & monitor your properties',
    gradient: 'from-emerald-600 to-teal-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    selected: 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-emerald-600',
    hover: 'hover:border-emerald-300 hover:bg-emerald-50/50',
  },
  {
    value: 'BUYER',
    label: 'Buyer / Tenant',
    icon: 'person_search',
    description: 'Search & save your dream home',
    gradient: 'from-amber-500 to-orange-600',
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    selected: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white border-amber-500',
    hover: 'hover:border-amber-300 hover:bg-amber-50/50',
  },
];

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, error, clearError, isLoading } = useAuthStore();

  useEffect(() => {
    clearError();
  }, [clearError]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [modalLoading, setModalLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    clearError();
    setSelectedRole(null);
    setShowRoleModal(true);
  };

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
  };

  const handleConfirmLogin = async () => {
    if (!selectedRole) return;
    setModalLoading(true);
    try {
      await login({ email, password, role: selectedRole });
      const { user: loggedInUser } = useAuthStore.getState();
      if (loggedInUser) {
        setShowRoleModal(false);
        navigate(getRoleDashboard(loggedInUser.role));
      }
    } catch {
      // Error is set in the store and displayed
    } finally {
      setModalLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowRoleModal(false);
    setSelectedRole(null);
    clearError();
  };

  return (
    <main className="flex min-h-screen w-full bg-background text-on-background font-body-md">
      {/* Left Side: Luxury Image & Marketing */}
      <section
        className="hidden md:flex md:w-1/2 relative bg-surface-container-high bg-cover bg-center"
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbOG8HNve_2Kvk-30KtFYAsXCA5lvJ87ZXtU6bSODdilEd-NVErmDu3Bt9fzc1Cxzxfa0RBVpNZthorP-ZwPIZxM8OZp55IBw3W_t6XAM6Pl2oMGoSj_YfamEIO67GfbIX6Qmy4UQSKJdOhSgBO0_ytBOVWBxRC8HBaiwg6uXQz5Aswt2r_FTpTL2MtK-oyCw5OToBcKX5gGtoQGlURG-8fHpHdaFAl7yCMiioX7SpgTf3bTM6CI5hXcOAchj_cPtPJQxMHH1LkPE')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/40 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end p-xl w-full max-w-2xl mx-auto h-full text-surface-container-lowest">
          <div className="mb-sm">
            <span className="material-symbols-outlined text-[48px] mb-md text-surface-container-lowest">architecture</span>
          </div>
          <h1 className="font-display-lg text-display-lg mb-sm tracking-tight text-surface-container-lowest drop-shadow-lg">
            Architectural Precision.
          </h1>
          <p className="font-body-lg text-body-lg text-surface-container-low max-w-md drop-shadow-md">
            Discover a curated portfolio of extraordinary properties that redefine modern living and architectural excellence.
          </p>
        </div>
      </section>

      {/* Right Side: Login Form */}
      <section className="w-full md:w-1/2 flex items-center justify-center p-margin-mobile md:p-margin-desktop bg-background relative overflow-hidden">
        {/* Ambient background elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-container/10 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary-container/10 rounded-full blur-[60px] pointer-events-none"></div>

        {/* Glassmorphism Login Card */}
        <div className="w-full max-w-[440px] bg-surface-container-lowest/70 backdrop-blur-[20px] border border-outline-variant/30 rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-md lg:p-lg relative z-10">
          <div className="text-center mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-base">Welcome back</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Sign in to your EstateHub account.</p>
          </div>

          {error && !showRoleModal && (
            <div className="mb-4 p-3 bg-error-container text-on-error-container rounded-lg text-sm flex justify-between items-center">
              <span>{error}</span>
              <button type="button" onClick={clearError} className="underline text-xs">Dismiss</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-sm" noValidate>
            {/* Email Field */}
            <div className="flex flex-col gap-base relative">
              <label htmlFor="email" className="font-label-md text-label-md text-on-surface">Email Address</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-outline">mail</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-3 pl-10 pr-4 border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none placeholder:text-outline-variant"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-base relative mt-xs">
              <label htmlFor="password" className="font-label-md text-label-md text-on-surface">Password</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-outline">lock</span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg py-3 pl-10 pr-12 border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none placeholder:text-outline-variant"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-outline hover:text-on-surface transition-colors focus:outline-none"
                  aria-label="Toggle password visibility"
                >
                  <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            {/* Options Row */}
            <div className="flex items-center justify-between mt-base mb-xs">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input type="checkbox" className="peer appearance-none w-4 h-4 border border-outline rounded bg-surface-container-lowest checked:bg-primary checked:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer" />
                  <span className="material-symbols-outlined text-[14px] text-on-primary absolute opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant group-hover:text-on-surface transition-colors">Remember me</span>
              </label>
              <Link to="/forgot-password" className="font-label-md text-label-md text-primary hover:text-primary-fixed-dim transition-colors">Forgot Password?</Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md rounded-lg py-3 mt-xs transition-all duration-300 shadow-[0_4px_14px_rgba(0,74,198,0.2)] hover:shadow-[0_6px_20px_rgba(0,74,198,0.3)] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Login to EstateHub</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-md">
              <div className="h-px bg-outline-variant/50 flex-1"></div>
              <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Or continue with</span>
              <div className="h-px bg-outline-variant/50 flex-1"></div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-outline-variant/60 bg-surface-container-lowest hover:bg-surface-container-low text-on-surface font-label-md text-label-md transition-all active:scale-[0.98]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                Google
              </button>
              <button type="button" className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-outline-variant/60 bg-surface-container-lowest hover:bg-surface-container-low text-on-surface font-label-md text-label-md transition-all active:scale-[0.98]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#1877F2" }} xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
                </svg>
                Facebook
              </button>
            </div>
          </form>

          {/* Footer Link */}
          <div className="mt-xl text-center">
            <p className="font-body-md text-body-md text-on-surface-variant">
              Don't have an account?
              <Link to="/register" className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors ml-1">Create Account</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* ROLE SELECTION MODAL                                              */}
      {/* ================================================================ */}
      {showRoleModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ animation: 'fadeIn 0.2s ease-out' }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-[6px]"
            onClick={handleCloseModal}
          />

          {/* Modal Card */}
          <div
            className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            style={{ animation: 'slideUp 0.25s ease-out' }}
          >
            {/* Modal Header */}
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-6 pb-5">
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-[22px]">manage_accounts</span>
                </div>
                <div>
                  <h2 className="text-white font-bold text-xl leading-tight">Continue As</h2>
                  <p className="text-white/60 text-sm mt-0.5">Select your account role to proceed</p>
                </div>
              </div>
            </div>

            {/* Role Grid */}
            <div className="p-6">
              {/* Backend error shown inside modal */}
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5">error</span>
                  <div>
                    <p className="font-semibold">Login Failed</p>
                    <p className="text-xs mt-0.5 text-red-600">{error}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                {ROLES.map((role) => {
                  const isSelected = selectedRole === role.value;
                  return (
                    <button
                      key={role.value}
                      type="button"
                      id={`role-btn-${role.value.toLowerCase()}`}
                      onClick={() => handleRoleSelect(role.value)}
                      className={`relative flex flex-col items-start gap-2 p-4 rounded-xl border-2 transition-all duration-200 text-left group ${
                        isSelected
                          ? role.selected + ' shadow-lg scale-[1.02]'
                          : `bg-white border-slate-200 text-slate-700 ${role.hover}`
                      }`}
                    >
                      {/* Selection indicator */}
                      {isSelected && (
                        <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-[14px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        </div>
                      )}
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                        isSelected ? 'bg-white/20' : role.bg
                      }`}>
                        <span className={`material-symbols-outlined text-[20px] ${isSelected ? 'text-white' : 'text-slate-600'}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                          {role.icon}
                        </span>
                      </div>
                      <div>
                        <p className={`font-bold text-sm leading-tight ${isSelected ? 'text-white' : 'text-slate-900'}`}>{role.label}</p>
                        <p className={`text-xs mt-0.5 leading-snug ${isSelected ? 'text-white/70' : 'text-slate-500'}`}>{role.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-5">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  id="confirm-role-login-btn"
                  onClick={handleConfirmLogin}
                  disabled={!selectedRole || modalLoading}
                  className="flex-[2] py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                >
                  {modalLoading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In{selectedRole ? ` as ${ROLES.find(r => r.value === selectedRole)?.label}` : ''}</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-center text-xs text-slate-400 mt-4">
                Your role must match your registered account type.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal animations */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px) scale(0.97) } to { opacity: 1; transform: translateY(0) scale(1) } }
      `}</style>
    </main>
  );
};

export default Login;
