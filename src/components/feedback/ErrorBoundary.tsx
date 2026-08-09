import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Catches render-time errors so a single broken section degrades to a
 * recoverable message instead of unmounting the whole app into a white screen.
 *
 * Also acts as the safety net for lazily-loaded routes: a failed chunk request
 * (flaky network, stale deploy) surfaces here with a working reload action.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Replace with a real reporter (Sentry, LogRocket) when one is available.
    console.error('[Journify] Unhandled UI error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    const { error } = this.state;

    if (!error) return this.props.children;

    return (
      <div
        role="alert"
        className="min-h-screen flex items-center justify-center bg-white px-6 py-28"
      >
        <div className="w-full max-w-lg bg-white border-4 border-black brutal-shadow p-8">
          <p className="label-mono bg-accent-pink border-4 border-black px-4 py-2 inline-block mb-6">
            Error
          </p>
          <h1 className="heading-lg mb-4">Something broke.</h1>
          <p className="text-base font-bold text-black mb-8 border-t-4 border-black pt-6">
            This part of the page failed to load. Reloading usually fixes it — if it
            keeps happening, please let us know.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="px-8 py-4 bg-accent-yellow border-4 border-black text-black font-black uppercase tracking-widest brutal-shadow brutal-hover cursor-pointer"
          >
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
