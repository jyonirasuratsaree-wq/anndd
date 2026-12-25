import type { VoucherItem } from '../data/cardContent';

interface VoucherGridProps {
  vouchers: VoucherItem[];
  claimedIds: Set<string>;
  onClaim: (id: string) => void;
}

export function VoucherGrid({
  vouchers,
  claimedIds,
  onClaim,
}: VoucherGridProps) {
  const claimedCount = claimedIds.size;
  const allClaimed = claimedCount === vouchers.length;

  return (
    <section
      id="quote"
      aria-labelledby="vouchers-heading"
      className="bg-primary-container/20 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 mb-6 sm:mb-8 border border-primary/25 text-left"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span aria-hidden="true" className="text-lg sm:text-2xl shrink-0">
            🎁
          </span>
          <h3
            id="vouchers-heading"
            className="text-sm sm:text-lg font-bold text-primary leading-snug"
          >
            Special Bribe &amp; Unlimited Hugs Voucher 🍫✨
          </h3>
        </div>
        <span className="text-xs font-medium text-on-primary-container tabular-nums whitespace-nowrap shrink-0">
          {claimedCount} / {vouchers.length} claimed
        </span>
      </div>

      <p className="text-xs sm:text-sm text-on-surface-variant mb-4">
        {allClaimed
          ? 'Saare peace offerings claim kar liye! Ab toh maaf kar de bestie? 🥰'
          : 'Tap each gift box to claim your peace offerings! 👇'}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
        {vouchers.map((voucher) => {
          const isClaimed = claimedIds.has(voucher.id);
          return (
            <button
              key={voucher.id}
              type="button"
              onClick={() => onClaim(voucher.id)}
              aria-pressed={isClaimed}
              className="group relative min-h-[104px] sm:min-h-[116px] w-full bg-surface/95 border border-primary/30 rounded-2xl p-3 sm:p-4 text-center cursor-pointer hover:scale-[1.03] active:scale-95 transition-transform duration-200 shadow-sm overflow-hidden flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {!isClaimed ? (
                <div className="flex flex-col items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="text-2xl sm:text-3xl block mb-1.5 transition-transform duration-200 group-hover:scale-110"
                  >
                    {voucher.emoji}
                  </span>
                  <span className="text-xs sm:text-sm text-on-surface font-semibold leading-tight sm:hidden">
                    {voucher.shortTitle}
                  </span>
                  <span className="hidden sm:block text-sm text-on-surface font-semibold leading-tight">
                    {voucher.title}
                  </span>
                  <span className="text-[11px] sm:text-xs text-primary mt-1 font-medium">
                    Tap to open
                  </span>
                </div>
              ) : (
                <div className="animate-card-reveal absolute inset-0 bg-primary text-on-primary flex flex-col items-center justify-center p-2.5">
                  <span
                    aria-hidden="true"
                    className="text-xl sm:text-2xl mb-1"
                  >
                    {voucher.claimedEmoji}
                  </span>
                  <span className="text-xs font-bold leading-tight">
                    Claimed!
                  </span>
                  <span className="text-[10px] sm:text-[11px] opacity-90 mt-0.5 leading-tight sm:hidden">
                    {voucher.claimedShortSubtitle}
                  </span>
                  <span className="hidden sm:block text-[11px] opacity-90 mt-0.5 leading-tight">
                    {voucher.claimedSubtitle}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
