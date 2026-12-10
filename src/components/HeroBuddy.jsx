import { useEffect, useRef, useState } from 'react';

function HeroBuddy() {
  const buttonRef = useRef(null);
  const singleClickTimer = useRef(0);
  const actionTimer = useRef(0);
  const runningTimer = useRef(0);
  const [action, setAction] = useState('idle');
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const button = buttonRef.current;
    const hero = button?.closest('.hero');
    if (!button || !hero) return undefined;

    const canFollow = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const position = { targetX: 0, targetY: 0, currentX: 0, currentY: 0, lastX: 0, lastY: 0, lastTime: 0 };
    let frameId = 0;

    const animateFollow = () => {
      position.currentX += (position.targetX - position.currentX) * 0.1;
      position.currentY += (position.targetY - position.currentY) * 0.1;
      button.style.setProperty('--buddy-x', `${position.currentX.toFixed(2)}px`);
      button.style.setProperty('--buddy-y', `${position.currentY.toFixed(2)}px`);
      if (Math.abs(position.targetX - position.currentX) > 0.12 || Math.abs(position.targetY - position.currentY) > 0.12) {
        frameId = window.requestAnimationFrame(animateFollow);
      } else {
        frameId = 0;
      }
    };

    const onPointerMove = (event) => {
      if (!canFollow || (event.pointerType && event.pointerType !== 'mouse')) return;
      const bounds = hero.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      position.targetX = Math.max(-18, Math.min(18, horizontal * 38));
      position.targetY = Math.max(-13, Math.min(13, vertical * 28));

      const now = performance.now();
      const distance = Math.hypot(event.clientX - position.lastX, event.clientY - position.lastY);
      const speed = distance / Math.max(1, now - position.lastTime);
      if (position.lastTime && speed > 1.15) {
        setRunning(true);
        window.clearTimeout(runningTimer.current);
        runningTimer.current = window.setTimeout(() => setRunning(false), 480);
      }
      position.lastX = event.clientX;
      position.lastY = event.clientY;
      position.lastTime = now;

      if (!frameId) frameId = window.requestAnimationFrame(animateFollow);
    };

    const onPointerLeave = () => {
      position.targetX = 0;
      position.targetY = 0;
      if (!frameId && canFollow) frameId = window.requestAnimationFrame(animateFollow);
    };

    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(runningTimer.current);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      button.style.removeProperty('--buddy-x');
      button.style.removeProperty('--buddy-y');
    };
  }, []);

  useEffect(() => () => {
    window.clearTimeout(singleClickTimer.current);
    window.clearTimeout(actionTimer.current);
    window.clearTimeout(runningTimer.current);
  }, []);

  const playAction = (nextAction, duration) => {
    window.clearTimeout(actionTimer.current);
    setAction(nextAction);
    actionTimer.current = window.setTimeout(() => setAction('idle'), duration);
  };

  const onClick = () => {
    window.clearTimeout(singleClickTimer.current);
    singleClickTimer.current = window.setTimeout(() => playAction('jump', 760), 230);
  };

  const onDoubleClick = () => {
    window.clearTimeout(singleClickTimer.current);
    playAction('roll', 880);
  };

  const actionClass = action === 'jump' ? 'is-jumping' : action === 'roll' ? 'is-rolling' : '';

  return (
    <button
      ref={buttonRef}
      className={`hero-buddy${running ? ' is-running' : ''}${actionClass ? ` ${actionClass}` : ''}`}
      type="button"
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      aria-label="Interactive companion. Click to jump or double-click to roll."
      title="Click to jump · double-click to roll"
    >
      <span className="buddy-shadow" />
      <span className="buddy-character" aria-hidden="true">
        <span className="buddy-antenna" />
        <span className="buddy-arm buddy-arm-left" />
        <span className="buddy-arm buddy-arm-right" />
        <span className="buddy-body">
          <span className="buddy-face"><i /><i /></span>
          <span className="buddy-mouth" />
          <span className="buddy-core" />
        </span>
        <span className="buddy-leg buddy-leg-left" />
        <span className="buddy-leg buddy-leg-right" />
      </span>
    </button>
  );
}

export default HeroBuddy;