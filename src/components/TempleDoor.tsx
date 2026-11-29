import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS, type Lang } from '../data/weddingData';
import { Diyas, GaneshaIcon, Mandala, Petals, Sparkles } from './Ornaments';

interface TempleDoorProps {
  onSelectLanguage?: () => void;
  onOpen: (withMusic: boolean) => void;
  reducedMotion?: boolean;
}

export function TempleDoor({
  onSelectLanguage,
  onOpen,
  reducedMotion = false,
}: TempleDoorProps) {
  const { t, setLang } = useLanguage();
  const [languageChosen, setLanguageChosen] = useState(false);
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const openTimerRef = useRef<number | null>(null);
  const dismissTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
      if (dismissTimerRef.current !== null) window.clearTimeout(dismissTimerRef.current);
    };
  }, []);

  const handleChooseLanguage = (chosenLang: Lang) => {
    if (languageChosen || opening) return;
    setLang(chosenLang);
    setLanguageChosen(true);
    onSelectLanguage?.();

    openTimerRef.current = window.setTimeout(() => {
      setOpening(true);
      onOpen(true);
      if (reducedMotion) {
        setDismissed(true);
        return;
      }
      dismissTimerRef.current = window.setTimeout(() => setDismissed(true), 3200);
    }, 3000);
  };

  if (dismissed) return null;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden bg-night transition-opacity duration-[1400ms] ease-in-out ${
        opening ? 'opacity-0 delay-[1600ms]' : 'opacity-100'
      }`}
      style={{
        pointerEvents: opening ? 'none' : 'auto',
        perspective: '1400px',
      }}
    >
      <div
        className={`absolute inset-0 transition-opacity duration-[2000ms] ease-out ${
          opening ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 55%, oklch(0.95 0.09 88 / 0.95), oklch(0.8 0.13 72 / 0.6) 35%, transparent 72%)',
        }}
      />
      {[0, 1].map((side) => (
        <div
          key={side}
          className="absolute inset-y-0 w-1/2 overflow-hidden will-change-transform"
          style={{
            left: side === 0 ? 0 : '50%',
            transformOrigin: side === 0 ? 'left center' : 'right center',
            transform: opening
              ? `translateX(${side === 0 ? '-101%' : '101%'}) rotateY(${side === 0 ? '' : '-'}10deg) scale(1.02)`
              : 'none',
            transition: 'transform 3s cubic-bezier(0.45, 0, 0.15, 1)',
          }}
        >
          <img
            src={ASSETS.templeDoor}
            alt=""
            width={1024}
            height={1536}
            className="h-full w-[200%] max-w-none object-cover"
            style={{ marginLeft: side === 0 ? 0 : '-100%' }}
          />
          <span
            className="absolute inset-0"
            style={{
              background:
                side === 0
                  ? 'linear-gradient(90deg, oklch(0.15 0.04 30 / 0.55), transparent 70%)'
                  : 'linear-gradient(270deg, oklch(0.15 0.04 30 / 0.55), transparent 70%)',
            }}
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-linear-to-b from-transparent via-accent/60 to-transparent" />
      <div
        className={`animate-rays pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          opening ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />
      {opening && (
        <span
          aria-hidden="true"
          className="animate-burst pointer-events-none absolute left-1/2 top-[55%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, oklch(0.98 0.06 92 / 0.9), oklch(0.85 0.13 80 / 0.35) 45%, transparent 70%)',
          }}
        />
      )}
      <Mandala
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"
        size={620}
      />
      <Sparkles count={26} />
      <Petals count={opening ? 24 : 10} />
      <Diyas className="bottom-8 opacity-90" count={5} />
      <div
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center transition-all duration-1000 ease-out ${
          opening ? 'pointer-events-none -translate-y-6 opacity-0' : 'opacity-100'
        }`}
      >
        {!languageChosen ? (
          <div className="hairline-gold max-w-md rounded-sm bg-maroon-deep/80 px-8 py-8 shadow-elegant backdrop-blur-md sm:px-10 sm:py-10">
            <div
              className="animate-flicker text-accent"
              style={{ textShadow: '0 0 40px oklch(0.8 0.13 78 / 0.8)' }}
            >
              <GaneshaIcon className="mx-auto h-16 w-16 sm:h-20 sm:w-20" />
            </div>
            <p className="tracking-royal mt-5 text-[0.6rem] uppercase text-accent/90 sm:text-xs">
              You are cordially invited
            </p>
            <p className="mt-2 font-display text-lg text-ivory/90 sm:text-xl">
              Choose Your Language · மொழியைத் தேர்ந்தெடுக்கவும்
            </p>
            <div
              className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
              role="group"
              aria-label="Choose invitation language"
            >
              <button
                type="button"
                onClick={() => handleChooseLanguage('en')}
                className="hairline-gold tracking-royal min-h-[44px] w-full min-w-[150px] cursor-pointer rounded-sm bg-accent px-6 py-3 text-[0.68rem] font-medium uppercase text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_-4px_var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleChooseLanguage('ta')}
                className="hairline-gold min-h-[44px] w-full min-w-[150px] cursor-pointer rounded-sm bg-background/10 px-6 py-3 text-sm font-medium text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_24px_-4px_var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              >
                தமிழ்
              </button>
            </div>
          </div>
        ) : (
          <div className="pointer-events-none rounded-full bg-background/5 px-8 py-6 backdrop-blur-[2px]">
            <div
              className="animate-flicker text-accent"
              style={{ textShadow: '0 0 40px oklch(0.8 0.13 78 / 0.8)' }}
            >
              <GaneshaIcon className="mx-auto h-16 w-16 sm:h-20 sm:w-20" />
            </div>
            <p className="tracking-royal mt-6 text-[0.6rem] uppercase text-accent/90 sm:text-xs">
              {t.ui.invited}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
