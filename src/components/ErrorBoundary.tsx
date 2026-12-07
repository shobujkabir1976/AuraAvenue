import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendlyDetail = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendlyDetail = `${parsed.error} (${parsed.operationType ?? 'operation'} at ${parsed.path ?? 'database'})`;
        }
      } catch {
        // plain text error
      }

      return (
        <div className="min-h-screen bg-[#FDF1F4] text-[#2A1821] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#F3C6D6] rounded-lg p-8 space-y-4 shadow-sm">
            <div className="text-xs uppercase tracking-[0.18em] text-[#C2255C] font-semibold">
              ÁURA AVENUE · Prop: Nishat Tasnim
            </div>
            <h1 className="font-serif text-2xl font-semibold text-[#6E1E3F]">
              Something interrupted your session
            </h1>
            <p className="text-sm text-[#7A5C69] leading-relaxed break-words">
              {friendlyDetail}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#C2255C] text-white text-xs font-semibold rounded-md hover:bg-[#A81D4E] transition-colors cursor-pointer"
            >
              Reload Storefront
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
