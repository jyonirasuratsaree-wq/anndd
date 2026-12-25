import { FLOATING_EMOJIS } from '../data/cardContent';

export function FloatingBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    >
      {FLOATING_EMOJIS.map((item, idx) => (
        <div
          key={`${item.emoji}-${idx}`}
          className={`absolute animate-float select-none ${item.className}`}
          style={{ animationDelay: item.delay }}
        >
          {item.emoji}
        </div>
      ))}
    </div>
  );
}
