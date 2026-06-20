import { ReactNode, CSSProperties } from 'react';
import { useMouseTilt } from '../hooks/useMouseTilt';

interface TiltCardProps {
  children: ReactNode;
  glowColor?: string;
  className?: string;
  style?: CSSProperties;
  onClick?: (e: React.MouseEvent) => void;
  enabled?: boolean;
}

export default function TiltCard({
  children,
  glowColor = 'rgba(0, 229, 255, 0.10)',
  className = '',
  style,
  onClick,
  enabled = true,
}: TiltCardProps) {
  const tiltRef = useMouseTilt(enabled);

  return (
    <div
      ref={tiltRef}
      className={`tilt-card ${className}`}
      style={{
        ...style,
        '--glow-color': glowColor,
      } as CSSProperties}
      onClick={onClick}
    >
      <div
        className="tilt-card-glow"
        aria-hidden="true"
      />
      <div className="tilt-card-content">
        {children}
      </div>
    </div>
  );
}
