import { useMemo, type CSSProperties, type ReactNode } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Lang } from '../data/weddingData';

export function GaneshaIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.2"
      >
        <path d="m47 29 5-14 12 9 12-9 5 14M44 33h40" />
        <path d="M47 40C32 26 15 33 16 49c1 13 11 23 25 21l8-10" />
        <path d="M81 40c15-14 32-7 31 9-1 13-11 23-25 21l8-10" />
        <path d="M47 39c4-8 10-12 17-12s13 4 17 12c6 12 2 22-8 29" />
        <path d="M51 56c-3 4-2 9 2 12m24-12c3 4 2 9-2 12" />
        <path d="M64 47c-6 7-6 14 0 21 5 6 6 12 2 17-4 5-11 5-14 1-3-4-1-9 3-12" />
        <path d="M48 72c-8 5-12 12-12 22 0 14 10 23 28 23s28-9 28-23c0-10-4-17-12-22" />
        <path d="M41 83c-9-4-17 1-17 10 0 6 4 10 11 11m52-21c9-4 17 1 17 10 0 6-4 10-11 11" />
        <path d="M49 96c6-5 24-5 30 0m-21 7 6 7 6-7" />
      </g>
      <circle cx="53" cy="49" r="2.5" fill="currentColor" />
      <circle cx="75" cy="49" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function Divider({
  className = '',
  label = '❁',
}: {
  className?: string;
  label?: ReactNode;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-accent/70 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-linear-to-r from-transparent to-accent/60 sm:w-24" />
      <span className="text-xs">◈</span>
      <span className="text-base">{label}</span>
      <span className="text-xs">◈</span>
      <span className="h-px w-12 bg-linear-to-l from-transparent to-accent/60 sm:w-24" />
    </div>
  );
}

export function CornerFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute -left-2 -top-2 h-6 w-6 border-l border-t border-accent/60" />
      <span className="pointer-events-none absolute -right-2 -top-2 h-6 w-6 border-r border-t border-accent/60" />
      <span className="pointer-events-none absolute -bottom-2 -left-2 h-6 w-6 border-b border-l border-accent/60" />
      <span className="pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 border-b border-r border-accent/60" />
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  reveal = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  reveal?: boolean;
}) {
  return (
    <header className={`${reveal ? 'reveal ' : ''}mx-auto max-w-2xl text-center`}>
      {eyebrow ? (
        <p className="tracking-royal text-[0.62rem] uppercase text-accent sm:text-xs">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl leading-tight text-primary sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <Divider className="mt-4" />
      {subtitle ? (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

export function Sparkles({
  count = 22,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        id: idx,
        left: (idx * 61) % 100,
        top: (idx * 37) % 100,
        size: 2 + ((idx * 3) % 4),
        delay: (idx * 0.83) % 6,
        duration: 3 + ((idx * 1.7) % 5),
      })),
    [count],
  );

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {dots.map((dot) => (
        <span
          key={dot.id}
          className="absolute rounded-full bg-accent"
          style={{
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            width: dot.size,
            height: dot.size,
            boxShadow: '0 0 8px var(--gold)',
            animation: `twinkle ${dot.duration}s ease-in-out ${dot.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function Mandala({
  className = '',
  size = 520,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      aria-hidden="true"
      className={`pointer-events-none absolute animate-spin-slow text-accent/25 ${className}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.6">
        <circle cx="100" cy="100" r="92" />
        <circle cx="100" cy="100" r="70" strokeDasharray="3 5" />
        <circle cx="100" cy="100" r="44" />
        {Array.from({ length: 24 }, (_, idx) => (
          <g key={idx} transform={`rotate(${idx * 15} 100 100)`}>
            <ellipse cx="100" cy="30" rx="7" ry="18" />
            <path d="M100 48 L100 62" />
          </g>
        ))}
        {Array.from({ length: 12 }, (_, idx) => (
          <g key={`p${idx}`} transform={`rotate(${idx * 30} 100 100)`}>
            <path d="M100 56 C112 72 112 88 100 100 C88 88 88 72 100 56 Z" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Diyas({
  count = 5,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-8 sm:gap-14 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, idx) => (
        <span
          key={idx}
          className="animate-float block"
          style={{ animationDelay: `${idx * 0.7}s` }}
        >
          <span
            className="animate-flicker block h-3 w-2 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-accent"
            style={{
              boxShadow: '0 0 22px 6px oklch(0.85 0.14 80 / 0.55)',
              animationDelay: `${idx * 0.4}s`,
            }}
          />
          <span className="mx-auto mt-0.5 block h-1.5 w-5 rounded-b-full bg-accent/70" />
        </span>
      ))}
    </div>
  );
}

export function Petals({
  count = 14,
  className = '',
}: {
  count?: number;
  className?: string;
}) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        id: idx,
        left: (idx * 97) % 100,
        delay: (idx * 1.37) % 12,
        duration: 11 + ((idx * 3.1) % 9),
        size: 7 + ((idx * 5) % 9),
        drift: ((idx % 5) - 2) * 40,
        opacity: 0.35 + (idx % 4) * 0.15,
      })),
    [count],
  );

  return (
    <div
      className={`motion-petals pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute top-0 block rounded-[100%_0_100%_0] bg-accent"
          style={
            {
              left: `${petal.left}%`,
              width: petal.size,
              height: petal.size * 1.5,
              opacity: petal.opacity,
              '--drift': `${petal.drift}px`,
              animation: `petal-fall ${petal.duration}s linear ${petal.delay}s infinite`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const options: Lang[] = ['en', 'ta'];

  return (
    <div
      className={`hairline-gold inline-flex items-center rounded-full bg-background/10 p-0.5 backdrop-blur ${className}`}
      role="group"
      aria-label="Language"
    >
      {options.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-[0.18em] transition-all duration-300 ${
            lang === code
              ? 'bg-accent text-accent-foreground shadow-[0_0_18px_-4px_var(--gold)]'
              : 'text-ivory/70 hover:text-accent'
          }`}
        >
          {code === 'en' ? 'EN' : 'தமிழ்'}
        </button>
      ))}
    </div>
  );
}
