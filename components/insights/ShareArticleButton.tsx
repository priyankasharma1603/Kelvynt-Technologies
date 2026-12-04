'use client';

import { Check, Share2 } from 'lucide-react';
import { useState } from 'react';

export function ShareArticleButton({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to copy
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-2 text-xs font-bold text-brand-charcoal transition-colors hover:border-brand-teal hover:text-brand-teal-deep"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-brand-teal-deep" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5" />
          <span>Share Article</span>
        </>
      )}
    </button>
  );
}
