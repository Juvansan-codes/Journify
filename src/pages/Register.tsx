import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { AuthLayout } from '../components/layout/AuthLayout';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);
  const [isBotChecked, setIsBotChecked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const evaluatePassword = (pass: string) => {
    let score = 0;
    if (pass.length > 5) score += 1;
    if (pass.length > 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    setStrength(Math.min(score, 4));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPassword(val);
    evaluatePassword(val);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!isBotChecked) {
      setErrorMsg('Please verify you are human.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulating API call for demonstration
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsSubmitting(false);
    navigate('/verify-2fa', { state: { email } });
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    // Simulating Google OAuth redirect
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSubmitting(false);
    navigate('/');
  };

  return (
    <AuthLayout title="Create Account" subtitle="JOIN THE ELITE">
      <div role="alert" aria-live="assertive">
        {errorMsg && (
          <div className="mb-4 bg-accent-pink border-2 border-black p-3 text-black font-black uppercase text-sm">
            {errorMsg}
          </div>
        )}
      </div>
      <form onSubmit={handleRegister} className="space-y-5">
        <div>
          <label
            htmlFor="register-name"
            className="block text-sm font-black uppercase text-black mb-2 tracking-widest"
          >
            Full Name
          </label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white border-2 border-black p-3 text-black font-bold focus:bg-accent-cyan/10 transition-colors"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="block text-sm font-black uppercase text-black mb-2 tracking-widest"
          >
            Email Address
          </label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white border-2 border-black p-3 text-black font-bold focus:bg-accent-cyan/10 transition-colors"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="block text-sm font-black uppercase text-black mb-2 tracking-widest"
          >
            Password
          </label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            aria-describedby={password.length > 0 ? 'password-strength' : undefined}
            required
            value={password}
            onChange={handlePasswordChange}
            className="w-full bg-white border-2 border-black p-3 text-black font-bold focus:bg-accent-cyan/10 transition-colors"
            placeholder="••••••••"
          />
          {/* Password Strength Meter */}
          {password.length > 0 && (
            <div id="password-strength" className="mt-3" aria-live="polite">
              <div className="flex justify-between text-xs font-black uppercase mb-1">
                <span>Password Strength</span>
                <span>
                  {strength <= 1 && 'Weak'}
                  {strength === 2 && 'Fair'}
                  {strength === 3 && 'Good'}
                  {strength === 4 && 'Strong'}
                </span>
              </div>
              <div className="flex gap-1 h-3" aria-hidden="true">
                <div className={`flex-1 border-2 border-black ${strength >= 1 ? 'bg-accent-pink' : 'bg-gray-200'}`}></div>
                <div className={`flex-1 border-2 border-black ${strength >= 2 ? 'bg-accent-yellow' : 'bg-gray-200'}`}></div>
                <div className={`flex-1 border-2 border-black ${strength >= 3 ? 'bg-accent-cyan' : 'bg-gray-200'}`}></div>
                <div className={`flex-1 border-2 border-black ${strength >= 4 ? 'bg-green-400' : 'bg-gray-200'}`}></div>
              </div>
            </div>
          )}
        </div>

        {/*
          Brutalist CAPTCHA. Rendered as a real <button> with role="checkbox"
          so it is reachable by Tab, togglable with Space/Enter, and announced
          with its checked state — the previous <div onClick> was invisible to
          keyboard and screen-reader users, which made registration impossible
          for them (WCAG 2.1.1, 4.1.2).
        */}
        <button
          type="button"
          role="checkbox"
          aria-checked={isBotChecked}
          onClick={() => setIsBotChecked(!isBotChecked)}
          className="w-full text-left flex items-center gap-4 p-4 bg-gray-50 border-2 border-black cursor-pointer group"
        >
          <span className={`w-8 h-8 border-2 border-black flex items-center justify-center transition-colors shrink-0 ${isBotChecked ? 'bg-green-400' : 'bg-white group-hover:bg-gray-200'}`}>
            {isBotChecked && (
              <svg aria-hidden="true" className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="4" d="M5 13l4 4L19 7"></path>
              </svg>
            )}
          </span>
          <span className="font-black uppercase text-sm tracking-widest select-none">
            I am human (Anti-Bot)
          </span>
        </button>

        <div className="pt-2">
          <Button type="submit" variant="primary" className="w-full bg-accent-pink">
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </div>
      </form>

      <div className="my-6 relative flex items-center justify-center">
        <div className="absolute inset-x-0 h-1 bg-black"></div>
        <span className="relative bg-white px-4 text-sm font-black uppercase border-2 border-black">
          Or
        </span>
      </div>

      <Button
        variant="secondary"
        className="w-full bg-white hover:bg-gray-50 flex items-center justify-center gap-3"
        onClick={handleGoogleLogin}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        {isSubmitting ? 'Redirecting...' : 'Continue with Google'}
      </Button>

      <div className="mt-6 text-center">
        <p className="text-sm font-bold">
          Already have an account?{' '}
          <Link to="/login" className="text-accent-cyan uppercase font-black hover:underline decoration-4 underline-offset-4 border-black">
            Login Here
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
