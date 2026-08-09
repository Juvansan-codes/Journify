import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { AuthLayout } from '../components/layout/AuthLayout';
import { FormField } from '../components/ui/FormField';
import { AuthFormError } from '../components/auth/AuthFormError';
import { useAuth } from '../context/auth-context';
import { loginSchema, type LoginValues } from '../lib/auth/schemas';
import { AuthError, MOCK_CREDENTIALS, isSupabaseConfigured } from '../lib/auth';

export function Login() {
  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

<<<<<<< HEAD
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    
    // Simulating API call for demonstration
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setIsSubmitting(false);
    navigate('/dashboard');
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    // Simulating Google OAuth redirect
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSubmitting(false);
    navigate('/dashboard');
=======
  // Set by ProtectedRoute when it intercepts a guarded page.
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/';

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      await signIn(values);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setError('root', {
        message:
          error instanceof AuthError ? error.message : 'Something went wrong. Please try again.',
      });
    }
  };

  const onGoogle = async () => {
    try {
      await signInWithGoogle();
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setError('root', {
        message: error instanceof AuthError ? error.message : 'Google sign in failed.',
      });
    }
>>>>>>> a365895 (feat(auth): add validated auth flow behind a swappable backend adapter)
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="CYBERSECURITY PORTAL">
<<<<<<< HEAD
      <div role="alert" aria-live="assertive">
        {errorMsg && (
          <div className="mb-4 bg-accent-pink border-2 border-black p-3 text-black font-black uppercase text-sm">
            {errorMsg}
          </div>
        )}
      </div>
      <form onSubmit={handleEmailLogin} className="space-y-5">
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-black uppercase text-black mb-2 tracking-widest"
          >
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white border-2 border-black p-3 text-black font-bold focus:bg-accent-yellow/10 transition-colors"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-black uppercase text-black mb-2 tracking-widest"
          >
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white border-2 border-black p-3 text-black font-bold focus:bg-accent-yellow/10 transition-colors"
            placeholder="••••••••"
          />
        </div>
=======
      <AuthFormError message={errors.root?.message} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <FormField
          id="login-email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <FormField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register('password')}
        />
>>>>>>> a365895 (feat(auth): add validated auth flow behind a swappable backend adapter)

        <div className="pt-2">
          <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Authenticating...' : 'Sign In with Email'}
          </Button>
        </div>
      </form>

      <div className="my-6 relative flex items-center justify-center">
<<<<<<< HEAD
        <div className="absolute inset-x-0 h-1 bg-black"></div>
        <span className="relative bg-white px-4 text-sm font-black uppercase border-2 border-black">
=======
        <div aria-hidden="true" className="absolute inset-x-0 h-1 bg-black"></div>
        <span className="relative bg-white px-4 text-sm font-black uppercase border-4 border-black">
>>>>>>> a365895 (feat(auth): add validated auth flow behind a swappable backend adapter)
          Or
        </span>
      </div>

      <Button
        variant="secondary"
        className="w-full bg-white hover:bg-gray-50 flex items-center justify-center gap-3"
        onClick={onGoogle}
        disabled={isSubmitting}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </Button>

      {!isSupabaseConfigured && (
        <p className="mt-6 text-xs font-bold text-black bg-accent-cyan border-2 border-black p-3">
          Demo mode — no backend connected yet. Sign in with{' '}
          <code className="font-mono font-black">{MOCK_CREDENTIALS.email}</code> /{' '}
          <code className="font-mono font-black">{MOCK_CREDENTIALS.password}</code>.
        </p>
      )}

      <div className="mt-6 text-center">
        <p className="text-sm font-bold">
          Don't have an account?{' '}
          <Link to="/register" className="text-accent-pink uppercase font-black hover:underline decoration-4 underline-offset-4">
            Register Here
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
