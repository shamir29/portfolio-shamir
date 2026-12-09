import { useEffect, useRef } from 'react';

interface CinematicBackdropProps {
  reducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  isWarmCream: boolean;
}

/**
 * Rich deep burgundy canvas (#2B0812) with subtle velvet depth,
 * understated warm cream constellation particles, and desktop cursor warmth.
 */
export function CinematicBackdrop({ reducedMotion }: CinematicBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    const particleCount = reducedMotion
      ? isMobile
        ? 12
        : 20
      : isMobile
        ? 14
        : 34;
    const maxDistance = isMobile ? 100 : 140;

    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.14 : 0.18),
      vy: (Math.random() - 0.5) * (isMobile ? 0.14 : 0.18),
      r: Math.random() * 1.25 + 0.6,
      alpha: Math.random() * 0.22 + 0.12,
      isWarmCream: idx % 3 === 0,
    }));

    const pointer = { x: width * 0.5, y: height * 0.4, active: false };
    const smoothPointer = { x: width * 0.5, y: height * 0.4 };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (isFinePointer && !reducedMotion && cursorGlowRef.current) {
        smoothPointer.x += (pointer.x - smoothPointer.x) * 0.08;
        smoothPointer.y += (pointer.y - smoothPointer.y) * 0.08;
        cursorGlowRef.current.style.transform = `translate3d(${smoothPointer.x - 280}px, ${smoothPointer.y - 280}px, 0)`;
        cursorGlowRef.current.style.opacity = pointer.active ? '1' : '0.35';
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistance * maxDistance) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / maxDistance) * 0.12;
            ctx.strokeStyle =
              p.isWarmCream && q.isWarmCream
                ? `rgba(246, 238, 223, ${lineAlpha * 1.15})`
                : `rgba(232, 204, 160, ${lineAlpha * 0.9})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        let boost = 0;
        if (isFinePointer && pointer.active && !reducedMotion) {
          const mdx = p.x - smoothPointer.x;
          const mdy = p.y - smoothPointer.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < 190) {
            boost = (1 - mDist / 190) * 0.3;
            ctx.strokeStyle = `rgba(246, 238, 223, ${(1 - mDist / 190) * 0.18})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(smoothPointer.x, smoothPointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.isWarmCream
          ? `rgba(246, 238, 223, ${Math.min(0.7, p.alpha + boost)})`
          : `rgba(232, 204, 160, ${Math.min(0.6, p.alpha + boost)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let rafId = 0;
    let isHidden = document.hidden;

    const tick = () => {
      if (!isHidden) {
        drawFrame();
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      setCanvasSize();
      if (reducedMotion) drawFrame();
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
    };

    drawFrame();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (isFinePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (isFinePointer) {
        window.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseleave', onMouseLeave);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#2B0812]"
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 70% 15%, rgba(92, 20, 42, 0.72) 0%, rgba(52, 11, 24, 0.88) 48%, #22060E 100%)',
      }}
    >
      {/* Slow atmospheric velvet burgundy & subtle warm champagne glows */}
      <div
        className={`absolute -top-[16%] -left-[10%] h-[68vh] w-[62vw] rounded-full opacity-75 blur-[130px] ${
          reducedMotion ? '' : 'animate-aurora-a'
        }`}
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(124, 26, 54, 0.44) 0%, rgba(64, 14, 29, 0.3) 50%, transparent 76%)',
        }}
      />
      <div
        className={`absolute top-[40%] -right-[10%] h-[66vh] w-[58vw] rounded-full opacity-65 blur-[140px] ${
          reducedMotion ? '' : 'animate-aurora-b'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(112, 22, 48, 0.36) 0%, rgba(232, 204, 160, 0.08) 50%, transparent 76%)',
        }}
      />

      {/* Warm cream & champagne subtle constellation network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" />

      {/* Desktop mouse-responsive soft cream warmth */}
      {!reducedMotion && (
        <div
          ref={cursorGlowRef}
          className="hidden lg:block fixed top-0 left-0 h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(246, 238, 223, 0.09) 0%, rgba(184, 56, 82, 0.08) 42%, transparent 70%)',
          }}
        />
      )}

      {/* Subtle cinema film grain */}
      <div className="film-grain-layer absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
