import React from 'react';
import { RefreshCw, Info, Sparkles } from 'lucide-react';

interface SourceNoticeProps {
  source: 'ai' | 'fallback';
  fallbackReason?: string | null;
  onRetry?: () => void;
  retryLabel?: string;
  busy?: boolean;
}

export const SourceNotice: React.FC<SourceNoticeProps> = ({
  source,
  fallbackReason,
  onRetry,
  retryLabel = 'Regenerate with Gemini AI',
  busy = false,
}) => {
  if (source === 'ai') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-indigo-500/25 bg-indigo-950/30 px-4 py-3 text-sm text-indigo-100">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-indigo-400 shrink-0" />
          <span>
            Personalized by <strong className="font-semibold text-white">Gemini AI</strong> using your live student profile.
          </span>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-3 py-1.5 text-xs font-medium text-indigo-100 hover:bg-indigo-500/25 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />
            {busy ? 'Generating...' : retryLabel}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-500/30 bg-amber-950/20 px-4 py-3 text-sm text-amber-100">
      <div className="flex items-start gap-2.5">
        <Info className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
        <div>
          <span className="font-medium text-amber-200">Curated Demo / Offline Fallback Content</span>
          <span className="text-amber-200/80">
            {' '}
            {fallbackReason
              ? `— Live AI notice: ${fallbackReason}`
              : '— Preloaded demo guidance. Click regenerate to personalize live with Gemini AI.'}
          </span>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />
          {busy ? 'Connecting to AI...' : retryLabel}
        </button>
      )}
    </div>
  );
};
