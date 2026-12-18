import { useEffect, useId, useRef, useState } from 'react';
import type { CoverScreens, Media } from '../../content/schema';
import { asset } from '../../lib/asset';
import { useInView, usePrefersReducedMotion } from '../../hooks/useInView';

/** How long each screen stays up, in ms */
const HOLD = 2800;
/** A tap lands this long before the screen it opens */
const TAP_LEAD = 380;
/** Where the taps land, as fractions of the screen box; they take turns so it reads as someone using it */
const TAPS: [number, number][] = [
  [0.5, 0.62],
  [0.32, 0.42],
  [0.68, 0.5],
  [0.5, 0.78],
  [0.4, 0.3],
];

/**
 * A cover banner whose device is switched on: the real screenshots take turns on its screen, each opened by a
 * soft tap, and a light ring breathes around it. Drawn as one SVG in the banner's own pixels, so the screens stay
 * lined up whether the frame crops the banner (fit "cover") or shows it whole ("contain").
 * It only runs while on screen, and holds still on the banner when reduced motion is asked for.
 */
export function LiveCover({ cover, screens, fit }: { cover: Media; screens: CoverScreens; fit: 'cover' | 'contain' }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, '0px');
  const reduced = usePrefersReducedMotion();
  const [woke, setWoke] = useState(false);
  const [shown, setShown] = useState(0);
  const [tap, setTap] = useState(0);
  const clip = `live-${useId().replace(/[^\w-]/g, '')}`;
  const live = inView && !reduced;
  const count = screens.images.length;

  useEffect(() => {
    if (inView) setWoke(true);
  }, [inView]);

  useEffect(() => {
    if (!live || count < 2) return;
    let open = 0;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setTap((t) => t + 1);
      open = window.setTimeout(() => setShown((n) => (n + 1) % count), TAP_LEAD);
    }, HOLD);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(open);
    };
  }, [live, count]);

  const { width: W, height: H } = screens.size;
  const s = screens.screen;
  const round = s.shape === 'round';
  const [tx, ty] = TAPS[tap % TAPS.length];
  const tapR = Math.min(s.width, s.height) * 0.07;
  const outline = round ? (
    <circle cx={s.x + s.width / 2} cy={s.y + s.height / 2} r={s.width / 2} />
  ) : (
    <rect x={s.x} y={s.y} width={s.width} height={s.height} rx={s.radius ?? 0} />
  );

  return (
    <svg
      ref={ref}
      className="pc-img pc-live"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={fit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice'}
      role="img"
      aria-label={cover.alt}
      data-live={live ? '' : undefined}
    >
      <defs>
        <clipPath id={clip}>{outline}</clipPath>
      </defs>
      <image href={asset(cover.src)} width={W} height={H} />
      {woke && !reduced && (
        <g clipPath={`url(#${clip})`}>
          {screens.images.map((src, n) => (
            <image
              key={src}
              className={`pc-live-shot${n === shown ? ' is-on' : ''}`}
              href={asset(src)}
              x={s.x}
              y={s.y}
              width={s.width}
              height={s.height}
              preserveAspectRatio="xMidYMid slice"
            />
          ))}
          {tap > 0 && <circle key={tap} className="pc-live-tap" cx={s.x + s.width * tx} cy={s.y + s.height * ty} r={tapR} />}
        </g>
      )}
      {!reduced && <g className="pc-live-ring">{outline}</g>}
    </svg>
  );
}
