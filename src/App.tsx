import { useEffect, useRef, useState } from 'react';
import { BackgroundMusic, type BackgroundMusicHandle } from './components/BackgroundMusic';
import { CursorFlowers, ScrollProgress } from './components/Effects';
import { Navbar } from './components/Navbar';
import {
  CountdownSection,
  EventsSection,
  FamiliesSection,
  FooterSection,
  HeroSection,
  RitualsSection,
  StorySection,
  VenueSection,
} from './components/Sections';
import { TempleDoor } from './components/TempleDoor';
import { LanguageProvider } from './context/LanguageContext';
import type { Lang } from './data/weddingData';
import { useReducedMotion } from './hooks/useReducedMotion';

function InvitationPage() {
  const [opened, setOpened] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const { reduced } = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  return (
    <div className="invitation-page relative">
      <TempleDoor
        onSelectLanguage={() => {
          musicRef.current?.prime();
        }}
        onOpen={(withMusic) => {
          if (withMusic) {
            musicRef.current?.start(reduced ? 0 : 1600);
          }
          setOpened(true);
          if (reduced) {
            requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }));
          }
        }}
        reducedMotion={reduced}
      />
      <div
        className={`transition-[opacity,transform,filter] duration-[2200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          opened
            ? 'opacity-100 blur-0 scale-100'
            : reduced
              ? 'opacity-0'
              : 'scale-[1.02] opacity-0 blur-[4px]'
        }`}
        aria-hidden={!opened}
        inert={!opened}
      >
        <Navbar />
        <main ref={mainRef} tabIndex={-1}>
          <HeroSection active={opened} />
          <StorySection />
          <CountdownSection />
          <EventsSection />
          <RitualsSection />
          <VenueSection />
          <FamiliesSection />
        </main>
        <FooterSection />
      </div>
      <BackgroundMusic ref={musicRef} started={opened} />
      {opened && !reduced && <ScrollProgress />}
      {opened && !reduced && <CursorFlowers />}
    </div>
  );
}

export default function App() {
  const isTamilUrl =
    typeof window !== 'undefined' &&
    (/\/ta(\/|$)/.test(window.location.pathname) ||
      window.location.hash.startsWith('#/ta') ||
      new URLSearchParams(window.location.search).get('lang') === 'ta');
  const initialLang: Lang = isTamilUrl ? 'ta' : 'en';

  return (
    <LanguageProvider initialLang={initialLang}>
      <InvitationPage />
    </LanguageProvider>
  );
}
