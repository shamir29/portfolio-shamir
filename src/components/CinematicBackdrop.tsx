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
}

/**
 * High-craft cool-platinum studio backdrop (#E2E6EE — matches the blended hero portrait studio sweep):
 * - Single-color brushed silver particle network
 * - Soft sculpted silver-pearl atmospheric lighting (zero blue/violet washes)
 * - Subtle architectural paper/film grain
 * - Desktop mouse-responsive silver sheen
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
        ? 14
        : 24
      : isMobile
        ? 18
        : 44;
    const maxDistance = isMobile ? 105 : 148;

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.14 : 0.2),
      vy: (Math.random() - 0.5) * (isMobile ? 0.14 : 0.2),
      r: Math.random() * 1.35 + 0.65,
      alpha: Math.random() * 0.2 + 0.12,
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
            const lineAlpha = (1 - dist / maxDistance) * 0.13;
            ctx.strokeStyle = `rgba(92, 100, 116, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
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
            boost = (1 - mDist / 190) * 0.25;
            ctx.strokeStyle = `rgba(104, 112, 128, ${(1 - mDist / 190) * 0.16})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(smoothPointer.x, smoothPointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(88, 96, 112, ${Math.min(0.55, p.alpha + boost)})`;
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
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#E2E6EE]"
    >
      {/* Sculpted cool-silver architectural light sweep */}
      <div
        className={`absolute -top-[18%] -left-[10%] h-[68vh] w-[62vw] rounded-full opacity-80 blur-[120px] ${
          reducedMotion ? '' : 'animate-aurora-a'
        }`}
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(255, 255, 255, 0.78) 0%, rgba(212, 218, 228, 0.45) 48%, transparent 74%)',
        }}
      />
      <div
        className={`absolute top-[30%] -right-[12%] h-[66vh] w-[58vw] rounded-full opacity-70 blur-[130px] ${
          reducedMotion ? '' : 'animate-aurora-b'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(182, 190, 204, 0.5) 0%, rgba(224, 228, 236, 0.35) 52%, transparent 76%)',
        }}
      />

      {/* Single-color brushed silver particle network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />

      {/* Desktop mouse-responsive luminous silver spotlight */}
      {!reducedMotion && (
        <div
          ref={cursorGlowRef}
          className="hidden lg:block fixed top-0 left-0 h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 255, 255, 0.62) 0%, rgba(196, 204, 218, 0.24) 38%, transparent 70%)',
          }}
        />
      )}

      {/* Subtle architectural paper/film grain */}
      <div className="film-grain-layer absolute inset-0 opacity-[0.04]" />
    </div>
  );
}
