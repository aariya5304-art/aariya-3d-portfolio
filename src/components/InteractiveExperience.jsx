import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Volume2, VolumeX, X } from 'lucide-react';

const INTRO_KEY = 'aariya-portfolio-intro-seen';
const HINT_KEY = 'aariya-portfolio-hint-seen';

function wasSeen(key) {
  try {
    return window.sessionStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

function markSeen(key) {
  try {
    window.sessionStorage.setItem(key, 'true');
  } catch {
    return;
  }
}

function playTone(audioContext, frequency = 540) {
  if (!audioContext || audioContext.state !== 'running') return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.025, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.08);
}

function InteractiveExperience() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const audioContextRef = useRef(null);
  const audioEnabledRef = useRef(false);
  const backTopVisibleRef = useRef(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [backTopVisible, setBackTopVisible] = useState(false);
  const [introVisible, setIntroVisible] = useState(() => !wasSeen(INTRO_KEY));
  const [hintVisible, setHintVisible] = useState(() => !wasSeen(HINT_KEY));

  useEffect(() => {
    if (!introVisible) return undefined;
    const timer = window.setTimeout(() => {
      markSeen(INTRO_KEY);
      setIntroVisible(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    if (!hintVisible) return undefined;
    const timer = window.setTimeout(() => {
      markSeen(HINT_KEY);
      setHintVisible(false);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [hintVisible]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!canvas || !cursor || !follower || !mediaQuery.matches || reducedMotion.matches) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const particles = [];
    const maximumParticles = 18;
    const position = { targetX: window.innerWidth / 2, targetY: window.innerHeight / 2, cursorX: window.innerWidth / 2, cursorY: window.innerHeight / 2, followerX: window.innerWidth / 2, followerY: window.innerHeight / 2, lastX: window.innerWidth / 2, lastY: window.innerHeight / 2 };
    let frameId = 0;
    let isVisible = false;
    let pixelRatio = 1;

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * pixelRatio);
      canvas.height = Math.round(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const pointerTarget = event.target instanceof Element ? event.target : null;
      const interactive = pointerTarget?.closest('a,button,[role="button"]');
      const magnetic = pointerTarget?.closest('.magnetic,.nav-cta,.button,.contact-circle');
      position.targetX = event.clientX;
      position.targetY = event.clientY;

      if (magnetic) {
        const bounds = magnetic.getBoundingClientRect();
        position.targetX += (bounds.left + bounds.width / 2 - event.clientX) * 0.24;
        position.targetY += (bounds.top + bounds.height / 2 - event.clientY) * 0.24;
      }

      const state = pointerTarget?.closest('[data-arrange-target]')
        ? 'draggable'
        : interactive
            ? 'interactive'
            : pointerTarget?.closest('.project-card')
              ? 'card'
              : 'default';
      cursor.dataset.state = state;
      follower.dataset.state = state;
      cursor.style.opacity = '1';
      follower.style.opacity = '1';
      document.body.classList.add('has-premium-cursor');

      const distance = Math.hypot(event.clientX - position.lastX, event.clientY - position.lastY);
      if (distance > 10) {
        if (particles.length >= maximumParticles) particles.shift();
        particles.push({ x: event.clientX, y: event.clientY, radius: 1 + Math.random() * 1.3, life: 1, velocityX: (Math.random() - 0.5) * 0.6, velocityY: (Math.random() - 0.5) * 0.6 });
      }
      position.lastX = event.clientX;
      position.lastY = event.clientY;
      isVisible = true;
      requestFrame();
    };

    const hideCursor = () => {
      isVisible = false;
      cursor.style.opacity = '0';
      follower.style.opacity = '0';
      cursor.dataset.state = 'default';
      follower.dataset.state = 'default';
      document.body.classList.remove('has-premium-cursor');
    };

    const animate = () => {
      position.cursorX += (position.targetX - position.cursorX) * 0.24;
      position.cursorY += (position.targetY - position.cursorY) * 0.24;
      position.followerX += (position.cursorX - position.followerX) * 0.14;
      position.followerY += (position.cursorY - position.followerY) * 0.14;
      cursor.style.transform = `translate3d(${position.cursorX}px,${position.cursorY}px,0)`;
      follower.style.transform = `translate3d(${position.followerX}px,${position.followerY}px,0)`;

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        particle.life -= 0.018;
        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }
        context.beginPath();
        context.fillStyle = `rgba(201,255,91,${particle.life * 0.52})`;
        context.shadowBlur = 12;
        context.shadowColor = '#c9ff5b';
        context.arc(particle.x, particle.y, particle.radius * particle.life, 0, Math.PI * 2);
        context.fill();
        if (particle.life <= 0) particles.splice(index, 1);
      }
      context.shadowBlur = 0;

      const cursorSettled = Math.abs(position.targetX - position.cursorX) < 0.1
        && Math.abs(position.targetY - position.cursorY) < 0.1
        && Math.abs(position.cursorX - position.followerX) < 0.1
        && Math.abs(position.cursorY - position.followerY) < 0.1;
      if ((isVisible && !cursorSettled) || particles.length > 0) frameId = window.requestAnimationFrame(animate);
      else frameId = 0;
    };

    const requestFrame = () => {
      if (!frameId) frameId = window.requestAnimationFrame(animate);
    };

    const onClickCapture = (event) => {
      if (!audioEnabledRef.current) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('.experience-tool,.arrange-controls')) return;
      if (target?.closest('a,button,[role="button"]')) playTone(audioContextRef.current, 480 + Math.random() * 140);
    };
    const onPointerOut = (event) => {
      if (!event.relatedTarget) hideCursor();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerout', onPointerOut);
    window.addEventListener('blur', hideCursor);
    document.addEventListener('click', onClickCapture, true);
    const onMotionChange = () => {
      if (reducedMotion.matches) hideCursor();
    };
    reducedMotion.addEventListener('change', onMotionChange);
    requestFrame();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', hideCursor);
      document.removeEventListener('click', onClickCapture, true);
      reducedMotion.removeEventListener('change', onMotionChange);
      document.body.classList.remove('has-premium-cursor');
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, []);

  useEffect(() => {
    let frameId = 0;
    const updateScroll = () => {
      frameId = 0;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      document.documentElement.style.setProperty('--scroll-progress', String(progress));
      const shouldShow = window.scrollY > 560;
      if (shouldShow !== backTopVisibleRef.current) {
        backTopVisibleRef.current = shouldShow;
        setBackTopVisible(shouldShow);
      }
    };
    const onScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateScroll);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.documentElement.style.removeProperty('--scroll-progress');
    };
  }, []);

  useEffect(() => () => {
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      void audioContextRef.current.close();
    }
  }, []);

  const dismissHint = () => {
    markSeen(HINT_KEY);
    setHintVisible(false);
  };

  const toggleSound = async () => {
    const nextEnabled = !soundEnabled;
    audioEnabledRef.current = nextEnabled;
    setSoundEnabled(nextEnabled);
    if (!nextEnabled) return;

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    if (!audioContextRef.current) audioContextRef.current = new AudioContextConstructor();
    if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume();
    playTone(audioContextRef.current, 660);
  };

  return (
    <>
      <canvas ref={canvasRef} className="cursor-particles" aria-hidden="true" />
      <div ref={followerRef} className="premium-cursor-follower" aria-hidden="true" />
      <div ref={cursorRef} className="premium-cursor" aria-hidden="true"><span /></div>
      <div className="scroll-progress" aria-hidden="true" />

      {introVisible && (
        <div className="experience-intro" role="status" aria-label="Portfolio introduction">
          <span className="intro-mark">A<span>.</span>M</span>
          <p>DESIGN. DEVELOP. REPEAT.</p>
          <div className="intro-progress"><i /></div>
          <button type="button" onClick={() => { markSeen(INTRO_KEY); setIntroVisible(false); }}>SKIP</button>
        </div>
      )}

      {hintVisible && (
        <div className="interaction-hint">
          <span>MOVE TO EXPLORE <i /> CLICK THE COMPANION</span>
          <button type="button" onClick={dismissHint} aria-label="Dismiss interaction hint"><X size={13} /></button>
        </div>
      )}

      <div className="experience-tools" role="group" aria-label="Experience controls">
        <button className="experience-tool" type="button" onClick={toggleSound} aria-label={soundEnabled ? 'Disable interface sounds' : 'Enable interface sounds'} aria-pressed={soundEnabled} title={soundEnabled ? 'Disable sounds' : 'Enable sounds'}>
          {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
        </button>
        <button className={`experience-tool back-to-top${backTopVisible ? ' is-visible' : ''}`} type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} aria-label="Back to top" title="Back to top" tabIndex={backTopVisible ? 0 : -1}>
          <ArrowUp size={17} />
        </button>
      </div>
    </>
  );
}

export default InteractiveExperience;