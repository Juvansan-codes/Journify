import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6 py-28">
      <div className="w-full max-w-lg bg-white border-4 border-black brutal-shadow p-8">
        <p className="label-mono bg-accent-cyan border-4 border-black px-4 py-2 inline-block mb-6">
          Error 404
        </p>
        <h1 className="heading-lg mb-4">Page not found.</h1>
        <p className="text-base font-bold text-black mb-8 border-t-4 border-black pt-6">
          The page you were looking for does not exist, or it has moved.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-4 bg-accent-yellow border-4 border-black text-black font-black uppercase tracking-widest brutal-shadow brutal-hover"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
