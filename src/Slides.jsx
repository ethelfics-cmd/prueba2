import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Sequence,
  Audio,
  staticFile,
  Img,
} from 'remotion';

const SLIDE_DURATION = 150;   // 5 seg por slide a 30fps
const TRANSITION_FRAMES = 20;

// Slide 2 empieza justo cuando termina el slide 1 (from=-83 + duration=150 = frame 67)
const SLIDE2_START = 67;
const SLIDE3_START = SLIDE2_START + SLIDE_DURATION; // 217

const WhiteFlash = () => {
  const frame = useCurrentFrame();
  const half = TRANSITION_FRAMES / 2;
  const opacity =
    frame < half
      ? interpolate(frame, [0, half], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : interpolate(frame, [half, TRANSITION_FRAMES], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return <AbsoluteFill style={{ backgroundColor: 'white', opacity }} />;
};

const TitleSlide = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const fadeOut = interpolate(frame, [135, 150], [1, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  const textX = interpolate(frame, [0, 25], [-40, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const imgX = interpolate(frame, [0, 25], [40, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const accentW = interpolate(frame, [10, 45], [0, 120], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: 'white', opacity, display: 'flex', flexDirection: 'row' }}>
      {/* Texto izquierda */}
      <div
        style={{
          flex: '0 0 55%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 60px 80px 80px',
          transform: `translateX(${textX}px)`,
        }}
      >
        <div style={{ width: accentW, height: 5, backgroundColor: '#e94560', borderRadius: 3, marginBottom: 28 }} />
        <div
          style={{
            fontSize: 78,
            fontWeight: 800,
            color: '#1a1a2e',
            fontFamily: 'Arial, sans-serif',
            lineHeight: 1.1,
            letterSpacing: '-2px',
          }}
        >
          Product<br />Manager
        </div>
        <div
          style={{
            fontSize: 26,
            color: '#888',
            fontFamily: 'Arial, sans-serif',
            fontWeight: 300,
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginTop: 22,
          }}
        >
          Gerente de Producto
        </div>
      </div>

      {/* Imagen derecha */}
      <div
        style={{
          flex: '0 0 45%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '50px 70px 50px 0',
          transform: `translateX(${imgX}px)`,
        }}
      >
        <Img
          src={staticFile('person.jpg')}
          style={{
            width: '100%',
            height: 580,
            objectFit: 'cover',
            borderRadius: 20,
            boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const TextSlide = ({ text, accentColor, index }) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const fadeOut = interpolate(frame, [135, 150], [1, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  const translateY = interpolate(frame, [0, 25], [40, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const accentW = interpolate(frame, [10, 50], [0, 200], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'white',
        opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px',
      }}
    >
      <div style={{ maxWidth: 960, transform: `translateY(${translateY}px)` }}>
        <div style={{ width: accentW, height: 5, backgroundColor: accentColor, borderRadius: 3, marginBottom: 42 }} />
        <div
          style={{
            fontSize: 48,
            fontWeight: 400,
            color: '#1a1a2e',
            fontFamily: 'Arial, sans-serif',
            lineHeight: 1.65,
          }}
        >
          {text}
        </div>
        <div
          style={{
            marginTop: 44,
            fontSize: 18,
            color: '#ccc',
            fontFamily: 'Arial, sans-serif',
            letterSpacing: '2px',
          }}
        >
          0{index} / 03
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const PMSlides = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'white' }}>
      {/* Slide 1 — titulo con imagen */}
      <Sequence from={-83} durationInFrames={SLIDE_DURATION}>
        <TitleSlide />
      </Sequence>

      {/* Slide 2 — empieza en frame 67 (justo cuando termina slide 1) */}
      <Sequence from={SLIDE2_START} durationInFrames={SLIDE_DURATION}>
        <TextSlide
          text="Es el responsable de definir la visión estratégica, el desarrollo y el lanzamiento de un producto o servicio."
          accentColor="#0f3460"
          index={2}
        />
      </Sequence>

      {/* Slide 3 */}
      <Sequence from={SLIDE3_START} durationInFrames={SLIDE_DURATION}>
        <TextSlide
          text="Actúa como el puente central entre los objetivos del negocio, el equipo de tecnología y las necesidades del cliente."
          accentColor="#533483"
          index={3}
        />
      </Sequence>

      {/* Transiciones blancas */}
      <Sequence from={SLIDE2_START - TRANSITION_FRAMES / 2} durationInFrames={TRANSITION_FRAMES}>
        <WhiteFlash />
      </Sequence>
      <Sequence from={SLIDE3_START - TRANSITION_FRAMES / 2} durationInFrames={TRANSITION_FRAMES}>
        <WhiteFlash />
      </Sequence>

      <Audio src={staticFile('music_new.mp3')} volume={0.35} />
    </AbsoluteFill>
  );
};
