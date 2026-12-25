import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { SHARE_NOTE, type VoucherItem } from '../data/cardContent';

interface CelebrationViewProps {
  claimedVouchers: VoucherItem[];
  onReset: () => void;
}

export function CelebrationView({
  claimedVouchers,
  onReset,
}: CelebrationViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_NOTE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="py-6 sm:py-8 animate-gentle-pop">
      <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-5 sm:mb-6 bg-primary-container rounded-full flex items-center justify-center animate-bounce shadow-lg border-2 border-primary/15">
        <span aria-hidden="true" className="text-5xl sm:text-6xl">
          🥳
        </span>
      </div>

      <h2 className="text-2xl sm:text-4xl font-bold text-primary mb-3 sm:mb-4 leading-tight [text-wrap:balance]">
        YAYYYY! MERI BESTIE MAAN GAYI! 🥳❤️
      </h2>

      <p className="text-sm sm:text-base text-on-surface max-w-md mx-auto mb-6 sm:mb-7 leading-relaxed">
        Ladai kitni bhi ho jaaye, teri friendship mere liye hamesha special
        rahegi.
      </p>

      {claimedVouchers.length > 0 && (
        <div className="bg-surface-container-low/80 border border-outline-variant/25 rounded-2xl p-4 mb-6 sm:mb-8 max-w-md mx-auto">
          <p className="text-xs font-semibold text-primary mb-2">
            Your claimed peace offerings ({claimedVouchers.length})
          </p>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            {claimedVouchers.map((v, i) => (
              <span key={v.id}>
                {i > 0 && (
                  <span aria-hidden="true" className="mx-1.5 text-outline">
                    ·
                  </span>
                )}
                <span aria-hidden="true" className="mr-1">
                  {v.emoji}
                </span>
                {v.shortTitle}
              </span>
            ))}
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto min-h-[46px] px-7 py-3 bg-surface-container-high text-on-surface rounded-full text-sm font-semibold hover:bg-surface-variant active:scale-95 transition-all duration-200 cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          <span>Send Again With Extra Love 💌</span>
        </button>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className="w-full sm:w-auto min-h-[46px] px-6 py-3 bg-primary-container/55 hover:bg-primary-container text-on-primary-container rounded-full text-sm font-semibold active:scale-95 transition-all duration-200 cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 shrink-0" />
              <span>Note Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" />
              <span>Copy Sweet Note</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
