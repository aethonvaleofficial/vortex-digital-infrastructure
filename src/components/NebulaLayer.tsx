interface Props {
  variant?: 'hero' | 'dark' | 'section';
}

export default function NebulaLayer({ variant = 'section' }: Props) {
  const opacity = variant === 'hero' ? 1 : 0.6;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)',
          filter: 'blur(60px)',
          opacity,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-5%',
          right: '-5%',
          width: '40vw',
          height: '40vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,229,255,0.07) 0%, transparent 70%)',
          filter: 'blur(80px)',
          opacity,
        }}
      />
      {variant === 'hero' && (
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '-5%',
            width: '30vw',
            height: '30vw',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      )}
    </div>
  );
}
