import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { AuthLayout } from '../components/layout/AuthLayout';
import { FormField } from '../components/ui/FormField';
import { AuthFormError } from '../components/auth/AuthFormError';
import { useAuth } from '../context/auth-context';
import {
  registerSchema,
  passwordStrength,
  STRENGTH_LABELS,
  type RegisterValues,
} from '../lib/auth/schemas';
import { AuthError } from '../lib/auth';

const STRENGTH_COLORS = [
  'bg-accent-pink',
  'bg-accent-pink',
  'bg-accent-yellow',
  'bg-accent-cyan',
  'bg-green-400',
];

export function Register() {
  const { signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', isHuman: false },
  });

  const password = watch('password');
  const strength = passwordStrength(password);

  const onSubmit = async (values: RegisterValues) => {
    try {
      const pending = await signUp({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      navigate('/verify-2fa', { state: { email: pending.email } });
    } catch (error) {
      setError('root', {
        message:
          error instanceof AuthError ? error.message : 'Something went wrong. Please try again.',
      });
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="JOIN THE ELITE">
      <AuthFormError message={errors.root?.message} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <FormField
          id="register-name"
          label="Full Name"
          type="text"
          autoComplete="name"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register('name')}
        />

        <FormField
          id="register-email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <div>
          <FormField
            id="register-password"
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            hint="At least 8 characters, with a capital letter and a number."
            error={errors.password?.message}
            {...register('password')}
          />

          {password && (
            <div className="mt-3">
              <div className="flex justify-between text-xs font-black uppercase mb-1">
                <span id="strength-label">Password Strength</span>
                {/*
                  Only the label is announced. The bar segments are decorative --
                  a screen reader reading out four coloured divs communicates
                  nothing about how strong the password is.
                */}
                <span aria-live="polite">{STRENGTH_LABELS[strength]}</span>
              </div>
              <div className="flex gap-1 h-3" aria-hidden="true">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`flex-1 border-2 border-black ${
                      strength >= step ? STRENGTH_COLORS[strength] : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/*
          A native checkbox, restyled with appearance-none.

          This replaced a <div onClick>, which could not be focused or activated
          by keyboard at all -- registration was impossible without a mouse. The
          native control brings tab order, Space to toggle, the checked state
          being announced, and the global focus ring, none of which had to be
          reimplemented.
        */}
        <div>
          <div className="flex items-center gap-4 p-4 bg-gray-50 border-4 border-black">
            <input
              type="checkbox"
              id="register-human"
              aria-describedby={errors.isHuman ? 'register-human-error' : undefined}
              className="appearance-none w-8 h-8 border-4 border-black bg-white checked:bg-green-400 shrink-0 cursor-pointer transition-colors"
              {...register('isHuman')}
            />
            <label
              htmlFor="register-human"
              className="font-black uppercase text-sm tracking-widest select-none cursor-pointer"
            >
              I am human (Anti-Bot)
            </label>
          </div>
          {errors.isHuman && (
            <p
              id="register-human-error"
              className="mt-2 text-sm font-black uppercase text-black bg-accent-pink border-2 border-black px-3 py-1 inline-block"
            >
              {errors.isHuman.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            className="w-full bg-accent-pink"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </div>
      </form>

      <div className="my-6 relative flex items-center justify-center">
        <div aria-hidden="true" className="absolute inset-x-0 h-1 bg-black"></div>
        <span className="relative bg-white px-4 text-sm font-black uppercase border-4 border-black">
          Or
        </span>
      </div>

      <Button
        variant="secondary"
        className="w-full bg-white hover:bg-gray-50 flex items-center justify-center gap-3"
        onClick={() => void signInWithGoogle().then(() => navigate('/'))}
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

      <div className="mt-6 text-center">
        <p className="text-sm font-bold">
          Already have an account?{' '}
          <Link to="/login" className="text-accent-cyan uppercase font-black hover:underline decoration-4 underline-offset-4">
            Login Here
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
