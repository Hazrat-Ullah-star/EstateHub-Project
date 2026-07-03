import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register, error, clearError, isLoading } = useAuthStore();
  
  useEffect(() => {
    clearError();
  }, [clearError]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'BUYER' // Default role
  });

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    // Basic validation for step 1
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role: formData.role,
      });
      localStorage.setItem('estatehub_pending_email', formData.email);
      navigate('/verify-otp', { state: { email: formData.email } });
    } catch (err) {
      // Handled by store
    }
  };

  return (
    <main className="bg-surface text-on-surface min-h-screen flex items-center justify-center p-margin-mobile md:p-margin-desktop font-body-md antialiased">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-gutter bg-surface-container-lowest/70 backdrop-blur-[20px] border border-outline-variant/30 rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden min-h-[700px]">
        {/* Left Side: Form Area */}
        <div className="p-lg flex flex-col justify-center bg-white/40">
          <div className="mb-xl">
            <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Join EstateHub</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Create your account to unlock premium real estate tools.</p>
          </div>
          
          {/* Step Indicator */}
          <div className="flex items-center mb-xl space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-label-md text-label-md shadow-sm border">1</div>
              <span className="font-label-sm text-label-sm mt-1">Details</span>
            </div>
            <div className="flex-1 h-px bg-outline-variant mb-5"></div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-label-md text-label-md shadow-sm border">2</div>
              <span className="font-label-sm text-label-sm mt-1">Role</span>
            </div>
          </div>
          
          {error && (
            <div className="mb-4 p-3 bg-error-container text-on-error-container rounded-lg text-sm flex justify-between items-center">
              <span>{error}</span>
              <button type="button" onClick={clearError} className="underline text-xs">Dismiss</button>
            </div>
          )}

          {step === 1 ? (
            <form className="space-y-sm" onSubmit={(e) => { e.preventDefault(); handleNextStep(); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-on-surface block">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full rounded-lg px-4 py-3 bg-surface-container-low text-on-surface font-body-md text-body-md border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" placeholder="John Doe" required />
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-on-surface block">Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-lg px-4 py-3 bg-surface-container-low text-on-surface font-body-md text-body-md border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface block">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full rounded-lg px-4 py-3 bg-surface-container-low text-on-surface font-body-md text-body-md border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none" placeholder="john@example.com" required />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
                <div className="space-y-1 relative">
                  <label className="font-label-md text-label-md text-on-surface block">Password</label>
                  <div className="relative flex items-center">
                    <input type={showPassword ? "text" : "password"} name="password" autoComplete="new-password" value={formData.password} onChange={handleChange} className="w-full rounded-lg px-4 py-3 bg-surface-container-low text-on-surface font-body-md text-body-md border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none pr-10" placeholder="••••••••" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 text-outline hover:text-on-surface transition-colors focus:outline-none" aria-label="Toggle password visibility">
                      <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>
                <div className="space-y-1 relative">
                  <label className="font-label-md text-label-md text-on-surface block">Confirm Password</label>
                  <div className="relative flex items-center">
                    <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange} className="w-full rounded-lg px-4 py-3 bg-surface-container-low text-on-surface font-body-md text-body-md border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none pr-10" placeholder="••••••••" required />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 text-outline hover:text-on-surface transition-colors focus:outline-none" aria-label="Toggle confirm password visibility">
                      <span className="material-symbols-outlined text-[20px]">{showConfirmPassword ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md py-3 rounded-lg mt-md flex justify-center items-center gap-2 transition-all shadow-[0_4px_14px_rgba(0,74,198,0.2)] active:scale-[0.98]">
                Continue to Step 2
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </form>
          ) : (
            <form className="space-y-sm" onSubmit={handleSubmit}>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Select your role</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['BUYER', 'AGENT', 'OWNER', 'TENANT'].map(role => (
                  <label key={role} className="p-4 border rounded-lg cursor-pointer transition-all">
                    <input type="radio" name="role" value={role} checked={formData.role === role} onChange={handleChange} className="sr-only" />
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border flex items-center justify-center">
                        {formData.role === role && <div className="w-3 h-3 bg-primary rounded-full"></div>}
                      </div>
                      <span className="font-label-md font-semibold text-on-surface capitalize">{role.toLowerCase()}</span>
                    </div>
                  </label>
                ))}
              </div>
              
              <div className="flex gap-4 mt-md">
                <button type="button" onClick={() => setStep(1)} className="w-1/3 py-3 rounded-lg border border-outline text-on-surface font-label-md hover:bg-surface-variant transition-colors">
                  Back
                </button>
                <button type="submit" disabled={isLoading} className="w-2/3 bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md py-3 rounded-lg flex justify-center items-center gap-2 transition-all shadow-[0_4px_14px_rgba(0,74,198,0.2)] active:scale-[0.98] disabled:opacity-70">
                  {isLoading ? 'Creating Account...' : 'Complete Registration'}
                </button>
              </div>
            </form>
          )}

          {step === 1 && (
            <>
              <div className="relative py-4 mt-sm flex items-center">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="flex-shrink-0 mx-4 text-on-surface-variant font-label-sm text-label-sm">or sign up with</span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>
              <div className="grid grid-cols-2 gap-sm">
                <button type="button" className="flex items-center justify-center gap-2 py-3 rounded-lg border border-outline-variant hover:bg-surface-variant/50 transition-colors bg-white font-label-md text-label-md text-on-surface">
                  Google
                </button>
                <button type="button" className="flex items-center justify-center gap-2 py-3 rounded-lg border border-outline-variant hover:bg-surface-variant/50 transition-colors bg-white font-label-md text-label-md text-on-surface">
                  Facebook
                </button>
              </div>
            </>
          )}
          
          <p className="text-center mt-md font-body-md text-body-md text-on-surface-variant">
            Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Sign In</Link>
          </p>
        </div>
        
        {/* Right Side: Illustration / Info Area */}
        <div className="hidden lg:block relative bg-surface-variant rounded-r-[16px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-surface-variant/50 z-10 mix-blend-multiply"></div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnqQCgvAZgAEyOJh3EjJFK7xSQwR5gwjXGPMnEGzQi6F1UvzdjS55SOsS6mVWmIdJ0GsW_gQEYHii6cKec-BZC5nTiRwzzfZ8U_C_BuygSVPIdqkVKqXI2AhdAe0XB9lhYJiID-vuzQkLmMGugz8Hbb-LzlSKNbSs4k8Yf7v7V4kF5oFqUey6umhFQQPzrZRB_beAflWwd4-CVSPcGV0hlFccOQ2ChvNOR7IAh2t0qKDa5NP9rYs8uk_0LvkEhutTH0IgDvaG8OB0" 
            alt="Modern architectural interior" 
            className="absolute inset-0 w-full h-full object-cover opacity-80" 
          />
          <div className="absolute bottom-0 left-0 right-0 p-lg z-20 bg-gradient-to-t from-black/60 to-transparent">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-md rounded-xl">
              <h3 className="font-headline-md text-headline-md text-white mb-2 tracking-tight">Architectural Precision.</h3>
              <p className="font-body-md text-body-md text-white/90">Join thousands of professionals and clients experiencing the future of real estate transactions.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Register;
