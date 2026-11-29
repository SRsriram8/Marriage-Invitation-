import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS, EVENTS, GUIDANCE, RITUALS, WEDDING_CONFIG } from '../data/weddingData';
import { useReveal } from '../hooks/useReveal';
import {
  CornerFrame,
  Divider,
  Diyas,
  GaneshaIcon,
  Mandala,
  Petals,
  SectionHeading,
  Sparkles,
} from './Ornaments';

export function HeroSection({ active }: { active: boolean }) {
  const { t } = useLanguage();

  const rise = (delay: string, extra = '') => ({
    className: `${active ? 'animate-rise-in' : 'translate-y-6 opacity-0 blur-[4px]'} ${extra}`,
    style: active ? { animationDelay: delay } : undefined,
  });

  return (
    <section
      id="home"
      className="vignette relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-night px-5 py-24"
    >
      <img
        src={ASSETS.pattern}
        alt=""
        aria-hidden="true"
        className="animate-slow-zoom pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16] mix-blend-luminosity"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 20%, oklch(0.8 0.13 78 / 0.22), transparent 60%)',
        }}
      />
      <div className="animate-rays pointer-events-none absolute inset-0" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="animate-drift-glow pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, oklch(0.8 0.13 78 / 0.35), transparent 70%)',
        }}
      />
      <span
        aria-hidden="true"
        className="animate-drift-glow pointer-events-none absolute -right-20 bottom-1/4 h-64 w-64 rounded-full blur-3xl"
        style={{
          animationDelay: '2.5s',
          background:
            'radial-gradient(circle, oklch(0.55 0.16 20 / 0.45), transparent 70%)',
        }}
      />
      <Mandala
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40"
        size={760}
      />
      <Sparkles count={34} />
      <Petals count={20} />

      <div className="relative mx-auto max-w-3xl text-center">
        <p {...rise('0.95s', 'tracking-royal text-[0.6rem] uppercase text-accent sm:text-xs')}>
          {t.ui.blessings}
        </p>
        <h1
          {...rise(
            '1.2s',
            'text-gold-shimmer mt-8 font-display text-[3.25rem] leading-[1.05] sm:text-7xl md:text-8xl',
          )}
        >
          {t.bride}
          <span className="mx-3 block font-display text-2xl italic text-accent/80 sm:mx-5 sm:inline sm:text-4xl">
            &amp;
          </span>
          {t.groom}
        </h1>
        <div {...rise('1.6s')}>
          <Divider className="mt-8" label={<GaneshaIcon className="h-5 w-5" />} />
        </div>
        <p
          {...rise(
            '1.9s',
            'mt-8 text-sm uppercase tracking-[0.28em] text-ivory/80 sm:text-base',
          )}
        >
          {t.weddingDateLabel}
        </p>
        <p {...rise('2.1s', 'mt-2 text-xs uppercase tracking-[0.22em] text-ivory/55')}>
          {t.venue}
        </p>
        <p
          {...rise(
            '2.35s',
            'mx-auto mt-10 max-w-md text-sm leading-relaxed text-ivory/70 sm:text-base',
          )}
        >
          {t.ui.hero}
        </p>
      </div>

      <Diyas className="bottom-16 opacity-90" />
      <span
        className="animate-float pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-accent/50"
        aria-hidden="true"
      >
        ⌄
      </span>
    </section>
  );
}

export function StorySection() {
  const ref = useReveal<HTMLElement>();
  const { t } = useLanguage();

  return (
    <section
      id="story"
      ref={ref}
      className="relative overflow-hidden bg-background px-5 py-20 sm:py-28"
    >
      <Mandala className="-right-40 -top-24 opacity-30" size={420} />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t.ui.storyEyebrow}
          title={t.ui.storyTitle}
          subtitle={t.invitationMessage}
        />
        <div className="mt-14 grid items-center gap-12 md:grid-cols-2">
          <div className="reveal group relative mx-auto w-full max-w-sm">
            <span
              className="pointer-events-none absolute -inset-4 rounded-[999px_20px_999px_20px] opacity-70 blur-[2px] transition-opacity duration-700 group-hover:opacity-100"
              style={{ background: 'var(--gradient-gold)' }}
              aria-hidden="true"
            />
            <CornerFrame className="relative">
              <div className="overflow-hidden rounded-[999px_20px_999px_20px] border border-accent/50 shadow-elegant">
                <img
                  src={ASSETS.couple}
                  alt={`${t.bride} & ${t.groom}`}
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
                />
              </div>
            </CornerFrame>
            <span
              className="animate-float absolute -left-6 -top-6 text-3xl text-accent/60"
              aria-hidden="true"
            >
              ❁
            </span>
            <span
              className="animate-float absolute -bottom-6 -right-6 text-3xl text-accent/60"
              style={{ animationDelay: '1.2s' }}
              aria-hidden="true"
            >
              ❁
            </span>
          </div>

          <div className="reveal text-center md:text-left">
            <p className="tracking-royal text-[0.6rem] uppercase text-accent sm:text-xs">
              {t.storyIntro}
            </p>
            <h3 className="mt-4 text-3xl text-primary sm:text-4xl">
              {t.bride} &amp; {t.groom}
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t.storyBody}
            </p>
            <p className="mt-6 font-display text-2xl italic text-primary/80">
              {t.weddingDateLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function getCountdownParts(targetMs: number): [number, number, number, number] | null {
  const diff = targetMs - Date.now();
  if (diff <= 0) return null;
  return [
    Math.floor(diff / 86_400_000),
    Math.floor(diff / 3_600_000) % 24,
    Math.floor(diff / 60_000) % 60,
    Math.floor(diff / 1_000) % 60,
  ];
}

export function CountdownSection() {
  const ref = useReveal<HTMLElement>();
  const { t } = useLanguage();
  const targetMs = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
  const [parts, setParts] = useState<[number, number, number, number] | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setParts(getCountdownParts(targetMs));
    setMounted(true);
    const id = window.setInterval(() => setParts(getCountdownParts(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return (
    <section
      id="wedding"
      ref={ref}
      className="vignette relative overflow-hidden bg-night px-5 py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, oklch(0.8 0.13 78 / 0.16), transparent 65%)',
        }}
      />
      <Sparkles count={18} />
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="[&_h2]:text-ivory [&_p]:text-ivory/70">
          <SectionHeading eyebrow={t.ui.saveTheDate} title={t.ui.countdownTitle} />
        </div>
        {mounted && !parts ? (
          <p className="reveal text-gold-shimmer mt-12 font-display text-3xl sm:text-5xl">
            {t.ui.began}
          </p>
        ) : (
          <div className="reveal mt-12 grid grid-cols-4 gap-2 sm:gap-5">
            {t.ui.units.map((label, idx) => (
              <div
                key={label}
                className="frame-glow card-lux rounded-sm bg-background/5 px-1 py-5 backdrop-blur-[2px] sm:py-8"
              >
                <p className="text-gold-shimmer font-display text-3xl tabular-nums sm:text-5xl md:text-6xl">
                  {String(parts?.[idx] ?? 0).padStart(2, '0')}
                </p>
                <p className="mt-2 text-[0.55rem] uppercase tracking-[0.22em] text-ivory/60 sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </div>
        )}
        <p className="mt-8 text-xs uppercase tracking-[0.24em] text-ivory/55 sm:text-sm">
          {t.weddingTime}
        </p>
      </div>
    </section>
  );
}

export function EventsSection() {
  const ref = useReveal<HTMLElement>();
  const { t } = useLanguage();

  return (
    <section
      id="events"
      ref={ref}
      className="relative overflow-hidden bg-secondary/40 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow={t.ui.celebrationsEyebrow}
          title={t.ui.ceremoniesTitle}
          subtitle={t.ui.ceremoniesSubtitle}
        />
        <ol className="relative mt-14 space-y-10 border-l border-accent/40 pl-8 sm:pl-12">
          {EVENTS.map((ev, idx) => {
            const localized = t.events[idx] ?? {
              name: ev.name,
              date: ev.date,
              time: ev.time,
              venue: ev.venue,
              description: ev.description,
            };
            return (
              <li key={ev.name} className="reveal relative">
                <span
                  className="animate-pulse-ring absolute -left-[2.35rem] top-1 flex h-9 w-9 items-center justify-center rounded-full border border-accent/60 bg-background text-accent sm:-left-[3.35rem]"
                  aria-hidden="true"
                >
                  {ev.glyph}
                </span>
                <article className="card-lux frame-glow rounded-sm bg-card p-6 shadow-elegant sm:p-8">
                  <h3 className="text-2xl text-primary sm:text-3xl">{localized.name}</h3>
                  <dl className="mt-4 space-y-1 text-sm text-muted-foreground">
                    <div className="flex gap-2">
                      <dt className="sr-only">Date</dt>
                      <dd>{localized.date}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="sr-only">Time</dt>
                      <dd className="text-primary/80">{localized.time}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="sr-only">Venue</dt>
                      <dd>{localized.venue}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {localized.description}
                  </p>
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-6 inline-block rounded-sm border border-primary/40 px-5 py-2.5 text-[0.6rem] uppercase tracking-[0.22em] text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_24px_-6px_var(--gold)]"
                  >
                    {t.ui.openOnMaps}
                  </a>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function RitualsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-background px-5 py-20 sm:py-28">
      <Sparkles count={14} className="opacity-40" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t.ui.traditionsEyebrow}
          title={t.ui.ritualsTitle}
          subtitle={t.ui.ritualsSubtitle}
          reveal={false}
        />
        <div className="mt-14 grid gap-px overflow-hidden border border-accent/30 bg-accent/30 sm:grid-cols-2 lg:grid-cols-3">
          {t.rituals.map((ritual, idx) => (
            <article key={ritual.name} className="card-lux bg-card p-7 text-center sm:p-8">
              <p className="animate-float font-display text-3xl text-accent" aria-hidden="true">
                {RITUALS[idx]?.glyph === 'ganesha' ? (
                  <GaneshaIcon className="mx-auto h-9 w-9" />
                ) : (
                  RITUALS[idx]?.glyph
                )}
              </p>
              <h3 className="mt-3 text-xl text-primary">{ritual.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {ritual.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VenueSection() {
  const ref = useReveal<HTMLElement>();
  const { t } = useLanguage();

  return (
    <section id="venue" ref={ref} className="bg-secondary/40 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={t.ui.whereEyebrow} title={t.ui.venueTitle} />
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">
          <CornerFrame className="reveal">
            <div className="frame-glow overflow-hidden rounded-sm border border-accent/40 shadow-elegant">
              <img
                src={ASSETS.venue}
                alt={t.venue}
                width={1536}
                height={1024}
                loading="lazy"
                className="h-64 w-full object-cover transition-transform duration-[1200ms] hover:scale-105 sm:h-80"
              />
            </div>
          </CornerFrame>

          <div className="reveal text-center md:text-left">
            <h3 className="text-2xl text-primary sm:text-3xl">{t.venue}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.address}</p>
            <p className="mt-5 text-sm uppercase tracking-[0.2em] text-primary/80">
              {t.weddingDateLabel}
            </p>
            <p className="mt-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">
              {t.weddingTime}
            </p>
            <a
              href={WEDDING_CONFIG.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="tracking-royal mt-8 inline-block rounded-sm bg-primary px-8 py-4 text-[0.62rem] uppercase text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-elegant"
            >
              {t.ui.getDirections}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FamiliesSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-background px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow={t.ui.gratitudeEyebrow}
          title={t.ui.familiesTitle}
          reveal={false}
        />
        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          {t.families.map((family) => (
            <div
              key={family.title}
              className="card-lux hairline-gold rounded-sm bg-card px-6 py-10 text-center"
            >
              <p className="tracking-royal text-[0.58rem] uppercase text-accent">
                {family.title}
              </p>
              <Divider className="mt-4" label="❦" />
              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {family.note}
              </p>
              <p className="mt-2 font-display text-2xl leading-snug text-primary">
                {family.parents}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          {t.relatives.map((rel) => (
            <div
              key={rel.title}
              className="card-lux hairline-gold rounded-sm bg-card px-6 py-8 text-center"
            >
              <p className="tracking-royal text-[0.58rem] uppercase text-accent">
                {rel.title}
              </p>
              <Divider className="mt-4" label="❦" />
              {rel.names.map((name) => (
                <p key={name} className="mt-3 font-display text-lg leading-snug text-primary">
                  {name}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {t.guidance.map((item, idx) => (
            <div key={item.title} className="text-center">
              <p className="animate-float font-display text-2xl text-accent" aria-hidden="true">
                {GUIDANCE[idx]?.glyph}
              </p>
              <h3 className="mt-2 text-lg text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FooterSection() {
  const ref = useReveal<HTMLElement>();
  const { t } = useLanguage();

  return (
    <footer
      ref={ref}
      className="vignette relative flex min-h-[85svh] items-center justify-center overflow-hidden bg-night px-5 py-24 text-center"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 65%, oklch(0.82 0.13 76 / 0.24), transparent 62%)',
        }}
      />
      <Mandala
        className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"
        size={640}
      />
      <Sparkles count={20} />
      <Petals count={12} />
      <div className="relative mx-auto max-w-2xl">
        <p className="animate-flicker font-display text-3xl text-accent" aria-hidden="true">
          ❁
        </p>
        <h2 className="reveal text-gold-shimmer mt-6 font-display text-5xl leading-tight sm:text-7xl">
          {t.bride} &amp; {t.groom}
        </h2>
        <Divider className="mt-6" label={<GaneshaIcon className="h-5 w-5" />} />
        <p className="reveal mt-6 font-display text-xl italic text-ivory/85 sm:text-2xl">
          {t.ui.closingLine}
        </p>
        <p className="reveal mt-8 text-xs uppercase tracking-[0.24em] text-ivory/60 sm:text-sm">
          {t.ui.thankYou}
        </p>
        <div className="mt-12 flex items-center justify-center gap-6" aria-hidden="true">
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              className="animate-flicker text-2xl text-accent"
              style={{ animationDelay: `${idx * 0.6}s` }}
            >
              ᪥
            </span>
          ))}
        </div>
        <p className="mt-10 text-[0.55rem] uppercase tracking-[0.24em] text-ivory/35">
          {t.weddingDateLabel} · {t.venue}
        </p>
      </div>
    </footer>
  );
}
