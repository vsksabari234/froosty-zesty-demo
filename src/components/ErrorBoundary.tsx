import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF5EE] text-[#2A1A14] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl bg-[#F2E9DD] border border-[#2A1A14]/15 p-8 text-center">
            <h1 className="font-display text-2xl text-[#2A1A14]">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-[#664D43]">
              We hit an unexpected issue loading Frosty Zesty. Please reload the page to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#C72D3D] text-[#FAF5EE] text-sm font-medium hover:bg-[#A0202D] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
