import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/auth-context';

/**
 * Minimal authenticated landing page.
 *
 * Its purpose is to give ProtectedRoute something real to guard and to make the
 * full loop — register, verify, sign in, sign out — demonstrable end to end.
 * The actual account features belong to a later milestone.
 */
export function Account() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (!user) return null;

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await signOut();
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-white">
      <div className="container-narrow">
        <div className="bg-white border-4 border-black brutal-shadow p-8 md:p-12">
          <p className="label-mono bg-accent-cyan border-4 border-black px-4 py-2 inline-block mb-8">
            Your account
          </p>

          <h1 className="heading-lg mb-8">{user.name}</h1>

          <dl className="space-y-6 border-t-4 border-black pt-8">
            <div>
              <dt className="label-mono mb-2">Email</dt>
              <dd className="text-lg font-bold text-black">{user.email}</dd>
            </div>

            <div>
              <dt className="label-mono mb-2">Verification</dt>
              <dd>
                <span
                  className={`inline-flex items-center gap-3 px-4 py-2 border-4 border-black font-black uppercase text-sm ${
                    user.verified ? 'bg-accent-cyan' : 'bg-accent-yellow'
                  }`}
                >
                  {user.verified ? (
                    <ShieldCheck aria-hidden="true" className="w-5 h-5" />
                  ) : (
                    <ShieldAlert aria-hidden="true" className="w-5 h-5" />
                  )}
                  {user.verified ? 'Verified' : 'Pending verification'}
                </span>
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-accent-pink border-4 border-black text-black font-black uppercase tracking-widest brutal-shadow brutal-hover cursor-pointer disabled:opacity-60 disabled:pointer-events-none"
          >
            <LogOut aria-hidden="true" className="w-5 h-5" />
            {isSigningOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </div>
    </div>
  );
}
