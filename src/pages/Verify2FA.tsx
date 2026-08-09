import { useState, useRef, useEffect } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { AuthLayout } from '../components/layout/AuthLayout';
import { AuthFormError } from '../components/auth/AuthFormError';
import { useAuth } from '../context/auth-context';
import { verifySchema } from '../lib/auth/schemas';
import { AuthError, MOCK_CREDENTIALS, isSupabaseConfigured } from '../lib/auth';

const DIGITS = 6;

export function Verify2FA() {
  const { verifyCode, resendCode } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const email = (location.state as { email?: string } | null)?.email;

  const [otp, setOtp] = useState<string[]>(() => Array(DIGITS).fill(''));
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  /*
   * This page is only meaningful mid-registration. It was previously reachable
   * directly, where it would accept any code and sign the visitor in, because
   * there was no registration to verify against in the first place.
   */
  if (!email) {
    return <Navigate to="/register" replace />;
  }

  const handleChange = (index: number, value: string) => {
    if (value && !/^\d+$/.test(value)) return;

    const next = [...otp];
    next[index] = value;
    setOtp(next);
    setErrorMsg('');

    if (value && index < DIGITS - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }
    if (event.key === 'ArrowRight' && index < DIGITS - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text/plain').replace(/\D/g, '').slice(0, DIGITS);
    if (!pasted) return;

    const next = [...otp];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtp(next);
    inputRefs.current[Math.min(pasted.length, DIGITS - 1)]?.focus();
  };

  const handleVerify = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg('');
    setStatusMsg('');

    const parsed = verifySchema.safeParse({ code: otp.join('') });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0].message);
      inputRefs.current[0]?.focus();
      return;
    }

    setIsVerifying(true);
    try {
      await verifyCode({ email, code: parsed.data.code });
      navigate('/account', { replace: true });
    } catch (error) {
      setErrorMsg(
        error instanceof AuthError ? error.message : 'Verification failed. Please try again.',
      );
      setOtp(Array(DIGITS).fill(''));
      inputRefs.current[0]?.focus();
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    setErrorMsg('');
    setStatusMsg('');
    try {
      await resendCode({ email });
      setStatusMsg('New code sent to your email.');
    } catch {
      setErrorMsg('Could not resend the code. Please try again shortly.');
    }
  };

  return (
    <AuthLayout title="Verify Security Code" subtitle="2FA REQUIRED">
      <AuthFormError message={errorMsg} />

      <div role="status" aria-live="polite">
        {statusMsg && (
          <div className="mb-4 bg-accent-cyan border-4 border-black p-3 text-black font-black uppercase text-sm">
            {statusMsg}
          </div>
        )}
      </div>

      <div className="text-center mb-8">
        <div aria-hidden="true" className="mx-auto w-16 h-16 bg-accent-cyan border-4 border-black brutal-shadow-sm flex items-center justify-center mb-4">
          <ShieldCheck className="w-8 h-8 text-black" />
        </div>
        <p className="text-sm font-bold">
          We've sent a 6-digit security code to <strong>{email}</strong>. Enter it below to verify
          your identity.
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-8">
        <fieldset className="border-0 p-0 m-0">
          <legend className="sr-only">Six digit security code</legend>
          <div className="flex justify-between gap-2 sm:gap-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(event) => handleChange(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                onPaste={handlePaste}
                inputMode="numeric"
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                aria-label={`Security code digit ${index + 1} of ${DIGITS}`}
                className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-black bg-white border-4 border-black focus:bg-accent-yellow focus:translate-y-[-4px] focus:shadow-[4px_4px_0_0_#000] transition-all"
              />
            ))}
          </div>
        </fieldset>

        <Button type="submit" variant="primary" className="w-full bg-accent-cyan" disabled={isVerifying}>
          {isVerifying ? 'Verifying...' : 'Verify & Continue'}
        </Button>
      </form>

      {!isSupabaseConfigured && (
        <p className="mt-6 text-xs font-bold text-black bg-accent-cyan border-2 border-black p-3">
          Demo mode — the code is{' '}
          <code className="font-mono font-black">{MOCK_CREDENTIALS.code}</code>.
        </p>
      )}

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
