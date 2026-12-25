import { Heart, Music, PauseCircle, Volume2, VolumeX } from 'lucide-react';

interface HeaderProps {
  isBgmPlaying: boolean;
  isSfxMuted: boolean;
  onToggleBgm: () => void;
  onToggleSfx: () => void;
}

export function Header({
  isBgmPlaying,
  isSfxMuted,
  onToggleBgm,
  onToggleSfx,
}: HeaderProps) {
  return (
    <header className="w-full bg-surface/85 backdrop-blur-md shadow-[0_12px_32px_-8px_rgba(255,183,197,0.35)] sticky top-0 z-40 border-b border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-14 sm:h-16 flex justify-between items-center gap-4">
        <a
          href="#greeting"
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
        >
          <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-primary fill-primary" />
          <span className="text-base sm:text-xl font-extrabold tracking-tight text-primary">
            Warm Embrace
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={isSfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={isSfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant border border-outline-variant/30 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {isSfxMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <div className="relative group">
            <button
              type="button"
              onClick={onToggleBgm}
              aria-pressed={isBgmPlaying}
              className={`min-h-[40px] flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 shadow-sm border cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95 ${
                isBgmPlaying
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-primary-container/65 hover:bg-primary-container text-on-primary-container border-primary/25'
              }`}
            >
              {isBgmPlaying ? (
                <PauseCircle className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
              ) : (
                <Music className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
              )}
              <span>{isBgmPlaying ? 'Pause BGM' : 'Play BGM'}</span>
              <span aria-hidden="true" className="hidden sm:inline text-xs">
                {isBgmPlaying ? '🎵' : '🎶'}
              </span>
            </button>

            <div className="pointer-events-none absolute right-0 top-full mt-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 bg-surface border border-outline-variant/30 text-on-surface text-[11px] px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap z-50">
              {isBgmPlaying ? 'Pause Cute BGM 🔇' : 'Play Cute BGM 🎵'}
            </div>
          </div>

          <span className="hidden md:inline-block text-on-surface-variant text-sm font-medium whitespace-nowrap shrink-0 ml-1">
            Please Gussa Mat Ho Yaar 🥺❤️
          </span>
        </div>
      </div>
    </header>
  );
}
