import { useParticles } from '../hooks/useParticles';

interface ParticleCanvasProps {
  count: number;
  isEntering: boolean;
}

export default function ParticleCanvas({ count, isEntering }: ParticleCanvasProps) {
  const canvasRef = useParticles(count, isEntering);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}
