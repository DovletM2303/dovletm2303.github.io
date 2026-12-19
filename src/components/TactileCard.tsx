import { useRef, type PointerEvent, type ReactNode } from 'react';

interface TactileCardProps {
  children: ReactNode;
  className?: string;
}

export function TactileCard({ children, className = '' }: TactileCardProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    return !reduced && finePointer;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt() || !innerRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 4.5;
    const rotateX = (0.5 - y) * 3.8;
    innerRef.current.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  };

  const handlePointerLeave = () => {
    if (!innerRef.current) return;
    innerRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div
      className={`tactile-card-wrap ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={innerRef} className="tactile-card-inner h-full">
        {children}
      </div>
    </div>
  );
}
