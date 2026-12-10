import { useEffect, useRef } from 'react';

function HeroScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return undefined;

    let cleanupScene = () => {};
    let disposed = false;
    const initialize = async () => {
      let THREE;
      try {
        THREE = await import('three');
      } catch {
        if (!disposed) canvas.dataset.unavailable = 'true';
        return;
      }
      if (disposed) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      canvas.dataset.unavailable = 'true';
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
    camera.position.set(0, 0, 4.7);
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    scene.add(new THREE.AmbientLight(0xffffff, 1.7));
    const keyLight = new THREE.DirectionalLight(0xc9ff5b, 3.2);
    keyLight.position.set(2, 3, 4);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x8bc4ce, 18, 8);
    fillLight.position.set(-3, -1, 2);
    scene.add(fillLight);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.76, 0.2, 160, 20, 2, 3),
      new THREE.MeshPhysicalMaterial({ color: 0xc9ff5b, metalness: 0.52, roughness: 0.22, clearcoat: 0.9 }),
    );
    sculpture.add(knot);

    const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xe9e6db, metalness: 0.82, roughness: 0.28 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.018, 12, 120), ringMaterial);
    ring.rotation.set(0.9, 0.2, -0.5);
    sculpture.add(ring);

    const secondRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.012, 10, 120),
      new THREE.MeshStandardMaterial({ color: 0x8bc4ce, metalness: 0.72, roughness: 0.3 }),
    );
    secondRing.rotation.set(-0.65, 0.4, 0.35);
    sculpture.add(secondRing);

    const bead = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.09, 2),
      new THREE.MeshStandardMaterial({ color: 0xf0eee9, metalness: 0.55, roughness: 0.2 }),
    );
    bead.position.set(1.18, 0.52, 0.08);
    sculpture.add(bead);

    let frameId = 0;
    let isDragging = false;
    let previousPointer = { x: 0, y: 0 };
    let targetRotation = { x: 0.12, y: 0 };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const renderFrame = (time = 0) => {
      sculpture.rotation.x += (targetRotation.x - sculpture.rotation.x) * 0.055;
      sculpture.rotation.y += (targetRotation.y - sculpture.rotation.y) * 0.055;
      ring.rotation.z = -0.5 + time * 0.00012;
      secondRing.rotation.y = 0.4 + time * 0.00016;
      renderer.render(scene, camera);
    };

    const animate = (time) => {
      renderFrame(time);
      frameId = window.requestAnimationFrame(animate);
    };

    const onPointerDown = (event) => {
      isDragging = true;
      previousPointer = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event) => {
      const bounds = canvas.getBoundingClientRect();
      if (isDragging) {
        targetRotation.y += (event.clientX - previousPointer.x) * 0.009;
        targetRotation.x += (event.clientY - previousPointer.y) * 0.009;
        previousPointer = { x: event.clientX, y: event.clientY };
      } else {
        targetRotation.y = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.8;
        targetRotation.x = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.45;
      }
      if (reducedMotion) renderFrame();
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    resize();
    if (reducedMotion) renderFrame();
    else frameId = window.requestAnimationFrame(animate);

    cleanupScene = () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
    };

    void initialize();
    return () => {
      disposed = true;
      cleanupScene();
    };
  }, []);

  return (
    <div className="hero-3d-scene" aria-label="Interactive 3D sculpture">
      <canvas ref={canvasRef} aria-label="Drag to rotate the 3D sculpture" />
      <span>DRAG TO ROTATE</span>
    </div>
  );
}

export default HeroScene;