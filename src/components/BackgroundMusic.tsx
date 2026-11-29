import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingData';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted?: () => boolean;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getPlayerState?: () => number;
  destroy?: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
      };
    },
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface BackgroundMusicHandle {
  prime: () => void;
  start: (fadeDelayMs?: number) => void;
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (!ytApiPromise) {
    ytApiPromise = new Promise((resolve) => {
      if (window.YT?.Player) {
        resolve(window.YT);
        return;
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        if (window.YT) {
          resolve(window.YT);
        }
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(script);
    });
  }
  return ytApiPromise;
}

export const BackgroundMusic = forwardRef<BackgroundMusicHandle, { started: boolean }>(
  function BackgroundMusic({ started }, ref) {
    const playerRef = useRef<YTPlayer | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const readyRef = useRef(false);
    const pendingStartRef = useRef(false);
    const unmuteOnPlayRef = useRef(false);
    const fadeTimerRef = useRef<number | null>(null);
    const retryTimerRef = useRef<number | null>(null);
    const fadeInTimeoutRef = useRef<number | null>(null);
    const [, setPlaying] = useState(false);

    const fadeVolumeToTarget = (player: YTPlayer, targetVolume = 35) => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }
      player.unMute();
      player.setVolume(0);
      let vol = 0;
      fadeTimerRef.current = window.setInterval(() => {
        vol += 3;
        if (vol >= targetVolume) {
          player.setVolume(targetVolume);
          if (fadeTimerRef.current !== null) {
            window.clearInterval(fadeTimerRef.current);
            fadeTimerRef.current = null;
          }
        } else {
          player.setVolume(vol);
        }
      }, 60);
    };

    useEffect(() => {
      let cancelled = false;

      loadYouTubeIframeApi().then((YT) => {
        if (cancelled || playerRef.current || !containerRef.current) return;
        playerRef.current = new YT.Player(containerRef.current, {
          videoId: WEDDING_CONFIG.music.youtubeId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: WEDDING_CONFIG.music.youtubeId,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            start: WEDDING_CONFIG.music.startSeconds,
          },
          events: {
            onReady: (event) => {
              readyRef.current = true;
              event.target.setVolume(35);
              event.target.seekTo(WEDDING_CONFIG.music.startSeconds, true);
              if (pendingStartRef.current) {
                pendingStartRef.current = false;
                unmuteOnPlayRef.current = true;
                event.target.mute();
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              setPlaying(event.data === 1);
              if (event.data === 1 && unmuteOnPlayRef.current) {
                unmuteOnPlayRef.current = false;
                event.target.unMute();
                event.target.setVolume(35);
              }
              if (event.data === 0) {
                event.target.seekTo(WEDDING_CONFIG.music.startSeconds, true);
                event.target.playVideo();
              }
            },
          },
        });
      });

      return () => {
        cancelled = true;
        if (fadeTimerRef.current !== null) window.clearInterval(fadeTimerRef.current);
        if (retryTimerRef.current !== null) window.clearInterval(retryTimerRef.current);
        if (fadeInTimeoutRef.current !== null) window.clearTimeout(fadeInTimeoutRef.current);
      };
    }, []);

    // Fallback unlock for strict browser autoplay policies when the door auto-opens without a click
    useEffect(() => {
      if (!started) return;

      const ensureAudiblePlayback = () => {
        const player = playerRef.current;
        if (!player || !readyRef.current) return;
        const state = player.getPlayerState?.();
        const muted = player.isMuted?.() ?? false;
        if (state !== 1 || muted) {
          unmuteOnPlayRef.current = false;
          if (state !== 1) {
            player.playVideo();
          }
          fadeVolumeToTarget(player, 35);
        }
      };

      const onFirstGesture = () => {
        ensureAudiblePlayback();
      };

      window.addEventListener('pointerdown', onFirstGesture, { passive: true, once: true });
      window.addEventListener('touchstart', onFirstGesture, { passive: true, once: true });
      window.addEventListener('keydown', onFirstGesture, { passive: true, once: true });

      return () => {
        window.removeEventListener('pointerdown', onFirstGesture);
        window.removeEventListener('touchstart', onFirstGesture);
        window.removeEventListener('keydown', onFirstGesture);
      };
    }, [started]);

    const prime = () => {
      const player = playerRef.current;
      if (!player || !readyRef.current) return;
      try {
        player.mute();
        player.seekTo(WEDDING_CONFIG.music.startSeconds, true);
        player.playVideo();
      } catch {
        // ignore if player is not ready yet
      }
    };

    const start = (fadeDelayMs = 0) => {
      const player = playerRef.current;

      const triggerFadeIn = () => {
        const activePlayer = playerRef.current;
        if (!activePlayer) return;
        fadeVolumeToTarget(activePlayer, 35);
      };

      if (!player || !readyRef.current) {
        pendingStartRef.current = true;
        fadeInTimeoutRef.current = window.setTimeout(triggerFadeIn, fadeDelayMs);
        return;
      }

      unmuteOnPlayRef.current = false;
      player.mute();
      player.seekTo(WEDDING_CONFIG.music.startSeconds, true);
      player.playVideo();

      let attempts = 0;
      if (retryTimerRef.current !== null) {
        window.clearInterval(retryTimerRef.current);
      }
      retryTimerRef.current = window.setInterval(() => {
        const activePlayer = playerRef.current;
        attempts += 1;
        if (!activePlayer || attempts > 10 || activePlayer.getPlayerState?.() === 1) {
          if (retryTimerRef.current !== null) {
            window.clearInterval(retryTimerRef.current);
            retryTimerRef.current = null;
          }
          return;
        }
        activePlayer.playVideo();
      }, 350);

      fadeInTimeoutRef.current = window.setTimeout(triggerFadeIn, fadeDelayMs);
    };

    useImperativeHandle(ref, () => ({ prime, start }));

    return (
      <div
        className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <div ref={containerRef} />
      </div>
    );
  },
);
