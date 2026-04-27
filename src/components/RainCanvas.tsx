import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const RainCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      0.1,
      1000
    );
    camera.position.z = 1;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Geometry and material for rain streaks
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    const velocities: number[] = [];
    const lengths: number[] = [];

    const PARTICLE_COUNT = 600;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = Math.random() * width - width / 2;
      const y = Math.random() * height - height / 2;
      const z = Math.random() * 0.5;

      positions.push(x, y, z);

      const vx = (Math.random() - 0.5) * 0.5;
      const vy = -(3 + Math.random() * 5);
      const vz = 0;
      velocities.push(vx, vy, vz);

      const length = 8 + Math.random() * 14;
      lengths.push(length);
    }

    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(positions), 3)
    );

    const material = new THREE.PointsMaterial({
      color: 0x96dcff,
      size: 0.5,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.08,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particlesRef.current = particles;

    // Store velocities and lengths in userData
    const userData = {
      velocities: new Float32Array(velocities),
      lengths: new Float32Array(lengths),
    };

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      const pos = geometry.attributes.position.array as Float32Array;
      const vels = userData.velocities;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;
        pos[idx] += vels[i * 3];
        pos[idx + 1] += vels[i * 3 + 1];

        // Reset if fallen below screen
        if (pos[idx + 1] < -height / 2) {
          pos[idx] = Math.random() * width - width / 2;
          pos[idx + 1] = height / 2 + 50;
        }
      }

      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      const newWidth = containerRef.current?.clientWidth ?? width;
      const newHeight = containerRef.current?.clientHeight ?? height;

      renderer.setSize(newWidth, newHeight);
      camera.left = -newWidth / 2;
      camera.right = newWidth / 2;
      camera.top = newHeight / 2;
      camera.bottom = -newHeight / 2;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    />
  );
};

export default RainCanvas;
