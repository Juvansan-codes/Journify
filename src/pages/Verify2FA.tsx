import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { AuthLayout } from '../components/layout/AuthLayout';
import { ShieldCheck } from 'lucide-react';

export function Verify2FA() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [errorMsg, setErrorMsg] = useState('');
  const [msg, setMsg] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  // using useLocation for potential future use or reading route state
  useLocation();

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    
    // Focus next available input or last
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length === 6) {
      setErrorMsg('');
      setIsVerifying(true);
      
      // Simulating API call for demonstration
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate any code being correct for the demo
      setIsVerifying(false);
      navigate('/');
    }
  };

  const handleResend = async () => {
    setMsg('');
    setErrorMsg('');
    
    // Simulating email send
    await new Promise(resolve => setTimeout(resolve, 800));
    setMsg('New OTP sent to your email.');
  };

  return (
    <AuthLayout title="Verify Security Code" subtitle="2FA REQUIRED">
      <div role="alert" aria-live="assertive">
        {errorMsg && (
          <div className="mb-4 bg-accent-pink border-2 border-black p-3 text-black font-black uppercase text-sm">
            {errorMsg}
          </div>
        )}
      </div>
      <div role="status" aria-live="polite">
        {msg && (
          <div className="mb-4 bg-accent-cyan border-2 border-black p-3 text-black font-black uppercase text-sm">
            {msg}
          </div>
        )}
      </div>
      <div className="text-center mb-8">
        <div className="mx-auto w-16 h-16 bg-accent-cyan rounded-xl border-2 border-black brutal-shadow-sm flex items-center justify-center mb-4">
          <ShieldCheck className="w-8 h-8 text-black" />
        </div>
        <p className="text-sm font-bold">
          We've sent a 6-digit security code to your email. Enter it below to verify your identity.
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-8">
        <div className="flex justify-between gap-2 sm:gap-4">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              aria-label={`Security code digit ${index + 1} of 6`}
              className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-black bg-white border-2 border-black focus:bg-accent-yellow focus:translate-y-[-4px] focus:shadow-[2px_2px_0_0_#000] transition-all"
            />
          ))}
        </div>

        <Button type="submit" variant="primary" className="w-full bg-accent-cyan">
          {isVerifying ? 'Verifying...' : 'Verify & Continue'}
        </Button>
      </form>

      <div className="mt-8 text-center border-t-4 border-black pt-6">
        <p className="text-sm font-bold">
          Didn't receive the code?{' '}
          <button
            type="button"
            onClick={handleResend}
            className="text-black uppercase font-black hover:bg-accent-yellow px-2 py-1 border-2 border-transparent hover:border-black transition-all cursor-pointer"
          >
            Resend OTP
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}
