import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

const SPEECH_LINES = ['Hey!', 'Catch me!', 'Too slow!', 'Hello!'];
const ROBOT_DEFINITIONS = [
  { id: 'orbit', name: 'Orbit', side: 'left', verticalPosition: 0.31 },
  { id: 'pixel', name: 'Pixel', side: 'right', verticalPosition: 0.58 },
];
const ROBOT_SPEECH = {
  hello: 'Hello!',
  catch: 'Catch me!',
  slow: 'Too slow!',
  hey: 'Hey!',
  race: 'Race!',
};

const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

function RobotCompanions() {
  const [enabled, setEnabled] = useState(true);
  const robotNodes = useRef({});
  const robots = useRef([]);
  const drag = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerPreference = window.matchMedia('(hover: hover) and (pointer: fine)');
    const canRoam = pointerPreference.matches && !motionPreference.matches && window.innerWidth > 1100;
    const now = performance.now();
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const createRobot = ({ id, name, side, verticalPosition }) => ({
      id,
      name,
      side,
      x: side === 'left' ? 8 : viewport.width - 64,
      y: viewport.height * verticalPosition,
      homeX: side === 'left' ? 8 : viewport.width - 64,
      verticalDirection: side === 'left' ? 1 : -1,
      velocityX: 0,
      velocityY: 0,
      facing: side === 'left' ? 1 : -1,
      mode: 'walk',
      modeUntil: 0,
      speechUntil: 0,
      nextMoodAt: now + 4200 + Math.random() * 5200,
      ignoreClickUntil: 0,
      hasDragged: false,
      phase: Math.random() * Math.PI * 2,
    });

    robots.current = ROBOT_DEFINITIONS.map(createRobot);

    const placeRobot = (robot) => {
      const element = robotNodes.current[robot.id];
      if (!element) return;
      element.style.setProperty('--robot-x', `${robot.x}px`);
      element.style.setProperty('--robot-y', `${robot.y}px`);
      element.style.setProperty('--robot-facing', String(robot.facing));
    };

    const say = (robot, line, time, duration = 1100) => {
      const element = robotNodes.current[robot.id];
      const bubble = element?.querySelector('.robot-speech');
      if (!bubble) return;
      bubble.textContent = line;
      bubble.dataset.visible = 'true';
      robot.speechUntil = time + duration;
    };

    const setMode = (robot, mode, time, line, duration) => {
      robot.mode = mode;
      robot.modeUntil = time + duration;
      const element = robotNodes.current[robot.id];
      if (element) element.dataset.mode = mode;
      if (line) say(robot, line, time, duration);
    };

    const runAway = (robot, pointerX, pointerY, time, line = ROBOT_SPEECH.catch) => {
      const centerX = robot.x + 29;
      const centerY = robot.y + 35;
      let horizontal = centerX - pointerX;
      let vertical = centerY - pointerY;
      const distance = Math.hypot(horizontal, vertical) || 1;
      horizontal /= distance;
      vertical /= distance;
      if (Math.abs(horizontal) < 0.2) horizontal = robot.side === 'left' ? 1 : -1;
      robot.velocityX = horizontal * (250 + Math.random() * 90);
      robot.velocityY = vertical * (160 + Math.random() * 100);
      robot.facing = horizontal >= 0 ? 1 : -1;
      setMode(robot, 'flee', time, line, 1150 + Math.random() * 350);
    };

    const pointer = { x: -10000, y: -10000, active: false };
    let frameId = 0;
    let previousFrame = performance.now();
    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;
    let raceAt = now + 15000 + Math.random() * 10000;
    let canAnimate = pointerPreference.matches && !motionPreference.matches && viewport.width > 1100;

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;

      const activeDrag = drag.current;
      if (activeDrag?.robotId) return;
      if (!activeDrag || Math.hypot(event.clientX - activeDrag.startX, event.clientY - activeDrag.startY) > 8) {
        const closestRobot = robots.current.reduce((closest, robot) => {
          const distance = Math.hypot(event.clientX - robot.x - 29, event.clientY - robot.y - 35);
          return distance < closest.distance ? { robot, distance } : closest;
        }, { robot: null, distance: 180 });
        if (activeDrag && closestRobot.robot && closestRobot.distance < 170) {
          runAway(closestRobot.robot, event.clientX, event.clientY, performance.now());
          closestRobot.robot.nextMoodAt = performance.now() + 1800;
        }
      }
    };

    const onPointerDown = (event) => {
      if (event.button !== 0 || event.target instanceof Element && event.target.closest('.robot-companion')) return;
      drag.current = { startX: event.clientX, startY: event.clientY, robotId: null };
    };

    const onPointerUp = () => {
      if (!drag.current?.robotId) drag.current = null;
    };

    const onScroll = () => {
      const currentScroll = window.scrollY;
      scrollImpulse += clamp((currentScroll - lastScrollY) * 0.16, -80, 80);
      lastScrollY = currentScroll;
    };

    const onPointerOut = (event) => {
      if (!event.relatedTarget) pointer.active = false;
    };

    const animate = (time) => {
      const delta = Math.min(0.05, Math.max(0.001, (time - previousFrame) / 1000));
      previousFrame = time;
      viewport.width = window.innerWidth;
      viewport.height = window.innerHeight;
      const minimumY = Math.max(90, viewport.height * 0.15);
      const maximumY = Math.max(minimumY + 40, viewport.height - 105);
      const minimumX = 7;
      const maximumX = Math.max(minimumX, viewport.width - 64);
      const timeNow = performance.now();

      if (timeNow >= raceAt) {
        robots.current.forEach((robot, index) => {
          if (robot.mode === 'walk') {
            robot.velocityY = index === 0 ? 190 : -190;
            setMode(robot, 'race', timeNow, ROBOT_SPEECH.race, 1250);
          }
        });
        raceAt = timeNow + 18000 + Math.random() * 18000;
      }

      robots.current.forEach((robot, index) => {
        if (robot.mode === 'walk' && pointer.active) {
          const distance = Math.hypot(pointer.x - robot.x - 29, pointer.y - robot.y - 35);
          if (distance < 158) {
            robot.facing = pointer.x > robot.x + 29 ? 1 : -1;
            setMode(robot, 'notice', timeNow, ROBOT_SPEECH.hey, 700);
          }
          if (distance < 92) runAway(robot, pointer.x, pointer.y, timeNow);
        }

        if (robot.mode === 'walk' && timeNow >= robot.nextMoodAt) {
          const mood = Math.random();
          if (mood < 0.26) setMode(robot, 'wave', timeNow, mood < 0.12 ? ROBOT_SPEECH.hello : null, 850);
          else if (mood < 0.36) setMode(robot, 'pause', timeNow, null, 950);
          else if (mood < 0.43) setMode(robot, 'hide', timeNow, ROBOT_SPEECH.slow, 450);
          else if (mood < 0.49 && index === 1) setMode(robot, 'follow', timeNow, null, 1050);
          robot.nextMoodAt = timeNow + 4800 + Math.random() * 7000;
        }

        if (robot.mode === 'walk' || robot.mode === 'notice' || robot.mode === 'wave' || robot.mode === 'pause' || robot.mode === 'follow') {
          if (robot.mode === 'walk' || robot.mode === 'follow') {
            const other = robots.current.find((entry) => entry.id !== robot.id);
            if (robot.mode === 'follow' && other) robot.y += (other.y - robot.y) * 0.5 * delta;
            else robot.y += robot.verticalDirection * 19 * delta;
            robot.y += scrollImpulse;
            robot.x += (robot.homeX - robot.x) * 0.045;
            robot.x += Math.sin(timeNow / 650 + robot.phase) * 0.12;
          }
          if (timeNow > robot.modeUntil && robot.mode !== 'walk') {
            setMode(robot, 'walk', timeNow, null, 0);
            robot.nextMoodAt = timeNow + 5200 + Math.random() * 6500;
          }
        } else if (robot.mode === 'race') {
          robot.y += robot.velocityY * delta;
          robot.x += Math.sin(timeNow / 180 + robot.phase) * 0.7;
          if (timeNow > robot.modeUntil) {
            robot.verticalDirection *= -1;
            setMode(robot, 'walk', timeNow, null, 0);
          }
        } else if (robot.mode === 'flee') {
          robot.x += robot.velocityX * delta;
          robot.y += robot.velocityY * delta;
          robot.velocityX *= 0.965;
          robot.velocityY *= 0.965;
          if (timeNow > robot.modeUntil) {
            robot.homeX = robot.side === 'left' ? minimumX : maximumX;
            robot.x = clamp(robot.x, minimumX, maximumX);
            robot.y = clamp(robot.y, minimumY, maximumY);
            robot.nextMoodAt = timeNow + 5000;
            if (Math.random() < 0.4) setMode(robot, 'hide', timeNow, ROBOT_SPEECH.slow, 520);
            else setMode(robot, 'walk', timeNow, ROBOT_SPEECH.slow, 950);
          }
        } else if (robot.mode === 'hide' && timeNow > robot.modeUntil) {
          robot.x = robot.side === 'left' ? minimumX : maximumX;
          robot.homeX = robot.x;
          robot.y = clamp(Math.random() * (maximumY - minimumY) + minimumY, minimumY, maximumY);
          setMode(robot, 'walk', timeNow, SPEECH_LINES[Math.floor(Math.random() * SPEECH_LINES.length)], 1000);
        }

        robot.y = clamp(robot.y, minimumY, maximumY);
        robot.x = clamp(robot.x, minimumX, maximumX);
        if (robot.y <= minimumY + 1 || robot.y >= maximumY - 1) robot.verticalDirection *= -1;
        if (pointer.active && robot.mode === 'notice') robot.facing = pointer.x > robot.x + 29 ? 1 : -1;

        const element = robotNodes.current[robot.id];
        if (element) {
          element.style.setProperty('--robot-x', `${robot.x}px`);
          element.style.setProperty('--robot-y', `${robot.y}px`);
          element.style.setProperty('--robot-facing', String(robot.facing));
          element.dataset.mode = robot.mode;
          const bubble = element.querySelector('.robot-speech');
          if (bubble && timeNow > robot.speechUntil) bubble.dataset.visible = 'false';
        }
      });

      scrollImpulse *= 0.78;
      frameId = window.requestAnimationFrame(animate);
    };

    if (canAnimate) frameId = window.requestAnimationFrame(animate);
    else {
      robots.current.forEach((robot) => {
        robot.x = robot.side === 'left' ? 8 : viewport.width - 52;
        robot.y = viewport.height - 112;
        placeRobot(robot);
      });
    }

    const syncMotion = () => {
      const shouldAnimate = pointerPreference.matches && !motionPreference.matches && window.innerWidth > 1100;
      if (shouldAnimate === canAnimate) return;
      canAnimate = shouldAnimate;
      if (canAnimate) {
        previousFrame = performance.now();
        frameId = window.requestAnimationFrame(animate);
        return;
      }
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      viewport.width = window.innerWidth;
      robots.current.forEach((robot) => {
        robot.x = robot.side === 'left' ? 8 : viewport.width - 52;
        robot.y = window.innerHeight - 112;
        robot.mode = 'walk';
        const element = robotNodes.current[robot.id];
        if (element) element.dataset.mode = 'walk';
        placeRobot(robot);
      });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('pointerout', onPointerOut);
    window.addEventListener('scroll', onScroll, { passive: true });
    motionPreference.addEventListener('change', syncMotion);
    pointerPreference.addEventListener('change', syncMotion);
    const onResize = () => {
      viewport.width = window.innerWidth;
      syncMotion();
      if (!canAnimate) {
        robots.current.forEach((robot) => {
          robot.x = robot.side === 'left' ? 8 : viewport.width - 52;
          robot.y = window.innerHeight - 112;
          placeRobot(robot);
        });
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      motionPreference.removeEventListener('change', syncMotion);
      pointerPreference.removeEventListener('change', syncMotion);
      drag.current = null;
    };
  }, [enabled]);

  const handlePointerDown = (id, event) => {
    const robot = robots.current.find((entry) => entry.id === id);
    if (!robot) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    robot.hasDragged = false;
    drag.current = { robotId: id, startX: event.clientX, startY: event.clientY };
    robot.mode = 'grabbed';
    event.currentTarget.dataset.mode = 'grabbed';
    const bubble = event.currentTarget.querySelector('.robot-speech');
    if (bubble) {
      bubble.textContent = ROBOT_SPEECH.hey;
      bubble.dataset.visible = 'true';
    }
  };

  const handlePointerMove = (id, event) => {
    if (drag.current?.robotId !== id) return;
    const robot = robots.current.find((entry) => entry.id === id);
    if (!robot) return;
    if (Math.hypot(event.clientX - drag.current.startX, event.clientY - drag.current.startY) > 6) robot.hasDragged = true;
    if (!robot.hasDragged) return;
    robot.x = clamp(event.clientX - 29, 7, Math.max(7, window.innerWidth - 64));
    robot.y = clamp(event.clientY - 35, Math.max(80, window.innerHeight * 0.12), window.innerHeight - 100);
    robot.facing = event.clientX >= drag.current.startX ? 1 : -1;
    event.currentTarget.style.setProperty('--robot-x', `${robot.x}px`);
    event.currentTarget.style.setProperty('--robot-y', `${robot.y}px`);
  };

  const handlePointerUp = (id, event) => {
    if (drag.current?.robotId !== id) return;
    const robot = robots.current.find((entry) => entry.id === id);
    drag.current = null;
    if (!robot) return;
    const time = performance.now();
    if (robot.hasDragged) {
      robot.ignoreClickUntil = time + 500;
      const centerX = robot.x + 29;
      const centerY = robot.y + 35;
      let horizontal = centerX - event.clientX;
      let vertical = centerY - event.clientY;
      const distance = Math.hypot(horizontal, vertical) || 1;
      horizontal = Math.abs(horizontal / distance) < 0.2 ? (robot.side === 'left' ? 1 : -1) : horizontal / distance;
      vertical /= distance;
      robot.velocityX = horizontal * 280;
      robot.velocityY = vertical * 180;
      robot.mode = 'flee';
      robot.modeUntil = time + 1100;
      robot.facing = horizontal >= 0 ? 1 : -1;
      event.currentTarget.dataset.mode = 'flee';
      const bubble = event.currentTarget.querySelector('.robot-speech');
      if (bubble) {
        bubble.textContent = ROBOT_SPEECH.slow;
        bubble.dataset.visible = 'true';
      }
    } else {
      robot.ignoreClickUntil = time + 300;
      robot.mode = 'wave';
      robot.modeUntil = time + 900;
      event.currentTarget.dataset.mode = 'wave';
    }
    robot.hasDragged = false;
  };

  const toggleEnabled = () => setEnabled((current) => !current);

  return (
    <>
      {enabled && ROBOT_DEFINITIONS.map((robot) => (
        <button
          className={`robot-companion robot-companion-${robot.id}`}
          type="button"
          key={robot.id}
          ref={(element) => { robotNodes.current[robot.id] = element; }}
          data-robot-id={robot.id}
          data-side={robot.side}
          data-mode={robot.mode}
          aria-label={`${robot.name} robot companion. Click to wave or drag to play.`}
          title={`${robot.name} · click to wave, drag to play`}
          onPointerDown={(event) => handlePointerDown(robot.id, event)}
          onPointerMove={(event) => handlePointerMove(robot.id, event)}
          onPointerUp={(event) => handlePointerUp(robot.id, event)}
          onPointerCancel={(event) => handlePointerUp(robot.id, event)}
          onClick={() => {
            const currentRobot = robots.current.find((entry) => entry.id === robot.id);
            if (currentRobot && performance.now() >= currentRobot.ignoreClickUntil && enabled) {
              currentRobot.mode = 'wave';
              currentRobot.modeUntil = performance.now() + 900;
              const element = robotNodes.current[robot.id];
              if (element) element.dataset.mode = 'wave';
              const bubble = element?.querySelector('.robot-speech');
              if (bubble) {
                bubble.textContent = ROBOT_SPEECH.hello;
                bubble.dataset.visible = 'true';
              }
            }
          }}
        >
          <span className="robot-speech" data-visible="false" aria-hidden="true" />
          <span className="robot-shadow" />
          <span className="robot-character" aria-hidden="true">
            <span className="robot-antenna" />
            <span className="robot-arm robot-arm-left" />
            <span className="robot-arm robot-arm-right" />
            <span className="robot-head">
              <span className="robot-face"><i /><i /></span>
              <span className="robot-mouth" />
            </span>
            <span className="robot-torso"><i /></span>
            <span className="robot-leg robot-leg-left" />
            <span className="robot-leg robot-leg-right" />
          </span>
        </button>
      ))}
      <button className={`robot-companion-toggle${enabled ? ' is-on' : ''}`} type="button" onClick={toggleEnabled} aria-pressed={enabled} aria-label={enabled ? 'Disable robot companions' : 'Enable robot companions'} title={enabled ? 'Disable robot companions' : 'Enable robot companions'}>
        <Sparkles size={15} />
        <span>ROBOTS {enabled ? 'ON' : 'OFF'}</span>
      </button>
    </>
  );
}

export default RobotCompanions;