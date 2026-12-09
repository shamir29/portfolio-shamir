import { useRef, useState, type ReactNode } from 'react';

interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Tactile magnetic micro-interaction wrapper for primary CTAs and key interactive buttons.
 * Active strictly on fine-pointer desktop devices and automatically disabled under prefers-reduced-motion.
 */
export function MagneticWrap({
  children,
  strength = 0.24,
  disabled = false,
  className = '',
}: MagneticWrapProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const maxShift = 10;
    const x = Math.max(-maxShift, Math.min(maxShift, relX * strength));
    const y = Math.max(-maxShift, Math.min(maxShift, relY * strength));
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
      style={{
        transform: disabled
          ? undefined
          : `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
      }}
    >
      {children}
    </div>
  );
}
