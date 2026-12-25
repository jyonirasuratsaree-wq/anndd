import { useEffect, useMemo, useState } from 'react';
import { Heart } from 'lucide-react';
import { CelebrationView } from './components/CelebrationView';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { FloatingBackground } from './components/FloatingBackground';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { VoucherGrid } from './components/VoucherGrid';
import { FUNNY_MESSAGES, VOUCHERS } from './data/cardContent';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [isForgiven, setIsForgiven] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [messageIndex, setMessageIndex] = useState(-1);
  const [claimedIds, setClaimedIds] = useState<Set<string>>(() => new Set());
  const [isBgmPlaying, setIsBgmPlaying] = useState(false);
  const [isSfxMuted, setIsSfxMuted] = useState(false);

  useEffect(() => {
    return () => {
      soundEngine.dispose();
    };
  }, []);

  const handleToggleBgm = () => {
    if (isBgmPlaying) {
      soundEngine.stopBgm();
      setIsBgmPlaying(false);
    } else {
      soundEngine.startBgm();
      setIsBgmPlaying(true);
    }
  };

  const handleToggleSfx = () => {
    const nextMuted = !isSfxMuted;
    soundEngine.setSfxMuted(nextMuted);
    setIsSfxMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.playPop(740, 'sine', 0.14);
    }
  };

  const handleClaimVoucher = (id: string) => {
    soundEngine.playChimeChord();
    setClaimedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleNoClick = () => {
    soundEngine.playNoBoop();
    setMessageIndex((prev) => (prev + 1) % FUNNY_MESSAGES.length);
    setNoClickCount((prev) => prev + 1);
  };

  const handleYesClick = () => {
    soundEngine.playCelebrationFanfare();
    setIsForgiven(true);
  };

  const handleReset = () => {
    soundEngine.playPop(440, 'sine', 0.18);
    setIsForgiven(false);
    setNoClickCount(0);
    setMessageIndex(-1);
    setClaimedIds(new Set());
  };

  const claimedVouchers = useMemo(
    () => VOUCHERS.filter((v) => claimedIds.has(v.id)),
    [claimedIds]
  );

  // Playful button scaling from the Stitch exports (clamped to prevent overflow)
  const noScale = Math.max(0.7, 1 - noClickCount * 0.05);
  const yesScale = Math.min(1.28, 1 + noClickCount * 0.06);

  // Expressive teddy reacts to user choices
  const heroEmoji = useMemo(() => {
    if (claimedIds.size === VOUCHERS.length) return '🥰';
    if (noClickCount >= 4) return '😭';
    if (noClickCount >= 1) return '🥺';
    return '🧸';
  }, [claimedIds.size, noClickCount]);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden text-on-surface selection:bg-primary-container selection:text-on-primary-container">
      <FloatingBackground />

      <Header
        isBgmPlaying={isBgmPlaying}
        isSfxMuted={isSfxMuted}
        onToggleBgm={handleToggleBgm}
        onToggleSfx={handleToggleSfx}
      />

      <main className="flex-grow flex items-center justify-center px-4 sm:px-6 py-6 sm:py-12 relative z-10">
        <div className="w-full max-w-2xl bg-surface/85 backdrop-blur-xl rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-10 shadow-[0_12px_32px_-8px_rgba(255,183,197,0.35)] glow-card border border-outline-variant/30 text-center transition-all duration-300">
          {!isForgiven ? (
            <div>
              {/* Hero / Opening Screen */}
              <section id="greeting" className="mb-6 sm:mb-8 scroll-mt-24">
                <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 sm:mb-6 bg-primary-container/40 rounded-full flex items-center justify-center shadow-inner animate-float border-2 border-primary/20">
                  <span
                    key={heroEmoji}
                    role="img"
                    aria-label="Cute teddy bear"
                    className="text-5xl sm:text-6xl animate-gentle-pop inline-block"
                  >
                    {heroEmoji}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-on-secondary-container mb-2">
                  Hey Bestie! 🥺❤️
                </p>

                <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-on-surface mb-2 leading-tight [text-wrap:balance]">
                  Please Gussa Mat Ho Yaar 🥺❤️
                </h1>

                <p className="text-sm sm:text-base text-on-surface-variant font-medium">
                  Mujhse naraz ho kya?
                </p>
              </section>

              {/* Emotional Appeal Section */}
              <section
                id="appeal"
                className="bg-surface-container-low/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 mb-4 sm:mb-6 border border-outline-variant/25 text-left scroll-mt-24"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-primary fill-primary mt-0.5 shrink-0" />
                  <p className="text-sm sm:text-base text-on-surface leading-relaxed font-medium sm:font-normal">
                    Yaar, tu meri life ki bahut special friend hai. Tujhe hurt
                    karna mera intention kabhi nahi tha. Please maan ja na! 🥺
                  </p>
                </div>
              </section>

              {/* Funny Warning Section */}
              <section
                id="warning"
                className="bg-secondary-container/30 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-5 mb-5 sm:mb-6 border border-secondary/20 flex items-center gap-3 sm:gap-4 text-left scroll-mt-24"
              >
                <span aria-hidden="true" className="text-2xl sm:text-3xl shrink-0">
                  🤭
                </span>
                <p className="text-xs sm:text-sm text-on-secondary-container font-medium leading-snug">
                  Itna gussa health ke liye achha nahi hai 😂 (aur meri sanity
                  ke liye bhi!)
                </p>
              </section>

              {/* Sweet Bribe & Gift Voucher Box Section */}
              <VoucherGrid
                vouchers={VOUCHERS}
                claimedIds={claimedIds}
                onClaim={handleClaimVoucher}
              />

              {/* Dynamic Encouragement Message for No Button */}
              <div
                aria-live="polite"
                className="min-h-[32px] mb-3 sm:mb-4 px-2 flex items-center justify-center"
              >
                {messageIndex >= 0 && (
                  <p
                    key={`${messageIndex}-${noClickCount}`}
                    className="text-sm sm:text-lg font-bold sm:font-semibold text-primary animate-gentle-pop"
                  >
                    {FUNNY_MESSAGES[messageIndex]}
                  </p>
                )}
              </div>

              {/* Interactive Decision Section */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-4 sm:mt-6">
                <button
                  type="button"
                  onClick={handleYesClick}
                  style={{ transform: `scale(${yesScale})` }}
                  className="w-full sm:w-auto min-h-[52px] px-8 py-3.5 sm:py-4 bg-gradient-to-r from-primary to-secondary text-on-primary rounded-full text-sm sm:text-lg font-bold sm:font-semibold shadow-lg hover:shadow-xl active:opacity-90 transition-all duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Thik Hai, Maaf Kiya ❤️
                </button>

                <button
                  type="button"
                  onClick={handleNoClick}
                  style={{ transform: `scale(${noScale})` }}
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 sm:py-4 bg-surface-container-high text-on-surface rounded-full text-sm sm:text-lg font-semibold hover:bg-surface-variant active:opacity-90 transition-all duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Nahi, Abhi Bhi Gussa Hu 😤
                </button>
              </div>
            </div>
          ) : (
            <CelebrationView
              claimedVouchers={claimedVouchers}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      <Footer />

      <ConfettiCanvas active={isForgiven} />
    </div>
  );
}
