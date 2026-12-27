import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useInView } from 'motion/react';
import { useTheme } from '../context/useTheme';
import { assetUrl } from '../lib/utils';

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function subscribe(listener: () => void) {
  motionPreference.addEventListener('change', listener);
  return () => motionPreference.removeEventListener('change', listener);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => motionPreference.matches);
}

function missingAlpha(video: HTMLVideoElement) {
  // Some WebM decoders discard alpha. The top corner should always be clear.
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return false;
  ctx.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1);
  return ctx.getImageData(0, 0, 1, 1).data[3] > 128;
}

export function BrandMotion({ variant }: { variant: 'icon' | 'wordmark' }) {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const container = useRef<HTMLSpanElement>(null);
  const visible = useInView(container, { once: true, amount: 0.5 });
  const [fallback, setFallback] = useState(false);
  const icon = variant === 'icon';
  const base = assetUrl(`brand/link/${theme}/${variant}`);
  const poster = base + '.webp';

  return (
    <span
      ref={container}
      aria-hidden={icon || undefined}
      role={icon ? undefined : 'img'}
      aria-label={icon ? undefined : 'MaChew'}
      className={icon
        ? 'block aspect-[64/45] w-12 shrink-0'
        : 'mx-auto block aspect-[8/3] w-full max-w-80 lg:mx-0 lg:-ml-4'}
    >
      {reduced || fallback || !visible ? (
        <img src={poster} alt="" className="block size-full" />
      ) : (
        <video
          key={base}
          className="block size-full"
          src={base + '.webm'}
          poster={poster}
          autoPlay muted playsInline loop={icon}
          onError={() => setFallback(true)}
          onLoadedData={({ currentTarget: video }) => {
            if (missingAlpha(video)) return setFallback(true);
            video.play().catch(error => {
              if (error.name === 'NotAllowedError') setFallback(true);
            });
          }}
        />
      )}
    </span>
  );
}

export function PortraitReveal({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [showPhoto, setShowPhoto] = useState(false);
  const [finished, setFinished] = useState(false);
  const flipped = showPhoto || reduced;


  useEffect(() => {
    if (flipped) return;
    // Keep the portrait reachable even if playback stalls.
    const timeout = window.setTimeout(() => setShowPhoto(true), 6500);
    return () => window.clearTimeout(timeout);
  }, [flipped, theme]);

  return (
    <div className="relative [perspective:1200px]">
      <div
        className="relative transition-transform duration-[850ms] ease-in-out [transform-style:preserve-3d] motion-reduce:transition-none"
        onTransitionEnd={event => {
          if (event.target === event.currentTarget && flipped) setFinished(true);
        }}
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        <div className="absolute inset-0 grid place-items-center overflow-hidden rounded-[1.75rem] border border-border-strong/75 bg-studio-portrait shadow-xl [backface-visibility:hidden]">
          <div className="absolute inset-0 bg-architectural-dots opacity-50" />
          {!reduced && !finished && (
            <video
              key={theme}
              className="relative w-[92%]"
              aria-label="MaChew"
              src={assetUrl(`brand/link/${theme}/card.webm`)}
              muted playsInline autoPlay
              onEnded={() => setShowPhoto(true)}
              onError={() => setShowPhoto(true)}
              onLoadedData={({ currentTarget }) => {
                if (missingAlpha(currentTarget)) return setShowPhoto(true);
                currentTarget.play().catch(error => {
                  if (error.name === 'NotAllowedError') setShowPhoto(true);
                });
              }}
            />
          )}
        </div>
        <div className="[backface-visibility:hidden] [transform:rotateY(180deg)]">
          {children}
        </div>
      </div>
    </div>
  );
}
