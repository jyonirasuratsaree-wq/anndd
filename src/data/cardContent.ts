export interface VoucherItem {
  id: string;
  emoji: string;
  title: string;
  shortTitle: string;
  claimedEmoji: string;
  claimedSubtitle: string;
  claimedShortSubtitle: string;
}

export const VOUCHERS: VoucherItem[] = [
  {
    id: 'chocolate',
    emoji: '🍫',
    title: 'Cadbury & Ferrero Pass',
    shortTitle: 'Cadbury & Ferrero',
    claimedEmoji: '🥰',
    claimedSubtitle: '1x Unlimited Chocolates',
    claimedShortSubtitle: '1x Chocolates',
  },
  {
    id: 'chai-maggi',
    emoji: '☕',
    title: 'Chai & Maggi Date',
    shortTitle: 'Chai & Maggi Date',
    claimedEmoji: '🥳',
    claimedSubtitle: 'Date On Me!',
    claimedShortSubtitle: 'Date On Me!',
  },
  {
    id: 'sorry-pass',
    emoji: '🎟️',
    title: 'Sorry-Acceptance Pass',
    shortTitle: 'Sorry Pass',
    claimedEmoji: '❤️',
    claimedSubtitle: 'Forgiven Forever!',
    claimedShortSubtitle: 'Forgiven!',
  },
  {
    id: 'pamper-day',
    emoji: '🌸',
    title: 'Spa & Pamper Day',
    shortTitle: 'Pamper Day',
    claimedEmoji: '✨',
    claimedSubtitle: '100% Relaxation',
    claimedShortSubtitle: 'Relaxation',
  },
  {
    id: 'movie-night',
    emoji: '🍿',
    title: 'Movie Night Choice',
    shortTitle: 'Movie Night',
    claimedEmoji: '🎬',
    claimedSubtitle: 'Your Pick & Popcorn',
    claimedShortSubtitle: 'Popcorn Pick',
  },
  {
    id: 'pizza-treat',
    emoji: '🍕',
    title: 'Pizza / Fast Food Treat',
    shortTitle: 'Pizza Treat',
    claimedEmoji: '😋',
    claimedSubtitle: 'Unlimited Cheesy Goodness',
    claimedShortSubtitle: 'Cheesy Goodness',
  },
];

export const FUNNY_MESSAGES: string[] = [
  'Areyyy bestie, itni bhi kya narazgi! 😭',
  'Ek smile toh kar de please 🥺',
  'Soch lo, baad mein chocolate bribe cancel ho jayegi! 🍫🥺',
  'Itna attitude? Par pyaar bhi toh utna hi hai! 🥰',
  "Okay fine, I'm ordering extra spicy Maggi without you! 🍜😤",
  'Man ja na warna main rone lag jaunga! 💧',
  'My heart is literally breaking into tiny pieces right now... 💔',
  'Tumhari kasam abse tang nahi karunga! (shayad) 🤥',
  'Last warning! The hug voucher is about to expire! 🫂✨',
];

export const FLOATING_EMOJIS: Array<{
  emoji: string;
  className: string;
  delay: string;
}> = [
  {
    emoji: '💖',
    className: 'top-10 left-6 sm:top-12 sm:left-10 text-2xl sm:text-3xl opacity-70',
    delay: '0s',
  },
  {
    emoji: '✨',
    className: 'top-1/4 right-6 sm:right-16 text-3xl sm:text-4xl opacity-60',
    delay: '1s',
  },
  {
    emoji: '🧸',
    className: 'bottom-28 left-6 sm:bottom-20 sm:left-1/4 text-2xl sm:text-3xl opacity-50',
    delay: '2s',
  },
  {
    emoji: '🌸',
    className: 'top-1/2 right-5 sm:left-12 sm:right-auto text-xl sm:text-2xl opacity-60',
    delay: '1.5s',
  },
  {
    emoji: '💝',
    className: 'hidden sm:block bottom-1/3 right-1/4 text-4xl opacity-70',
    delay: '2.5s',
  },
];

export const CONFETTI_COLORS: string[] = [
  '#864e5a',
  '#ffb7c5',
  '#6d5483',
  '#e4c6fd',
  '#ffd9df',
];

export const SHARE_NOTE =
  'Yaar, ladai kitni bhi ho jaaye, teri friendship mere liye hamesha special rahegi. Maaf kar de please! 🥺❤️';
