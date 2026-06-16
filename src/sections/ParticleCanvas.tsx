import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function supershape(theta: number, m: number, n1: number, n2: number, n3: number, a: number, b: number): number {
  const t1 = Math.abs((1 / a) * Math.cos(m * theta / 4));
  const t1p = Math.pow(t1, n2);
  const t2 = Math.abs((1 / b) * Math.sin(m * theta / 4));
  const t2p = Math.pow(t2, n3);
  const r = Math.pow(t1p + t2p, -1 / n1);
  return r;
}

function createParticles(): THREE.Points {
  const count = window.innerWidth < 768 ? 4000 : 8000;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const constants = { m: 6, n1: 0.6, n2: 1.2, n3: 2.0, a: 1, b: 1, radius: 60 };
  const baseColor = new THREE.Color(0x297DA1);

  for (let i = 0; i < count; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = 2 * Math.PI * Math.random();
    const rPhi = supershape(phi, constants.m, constants.n1, constants.n2, constants.n3, constants.a, constants.b);
    const rTheta = supershape(theta, constants.m, constants.n1, constants.n2, constants.n3, constants.a, constants.b);
    const r = constants.radius * rPhi * rTheta * (0.8 + Math.random() * 0.4);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const colorVariation = (Math.random() - 0.5) * 0.2;
    colors[i * 3] = baseColor.r + colorVariation;
    colors[i * 3 + 1] = baseColor.g + colorVariation;
    colors[i * 3 + 2] = baseColor.b + colorVariation;

    sizes[i] = Math.random() * 2 + 0.5;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 1.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    depthWrite: false,
  });

  return new THREE.Points(geometry, material);
}

function createSentinelParticles(): THREE.Points {
  const count = 80;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const baseColor = new THREE.Color(0xFFBC00);

  for (let i = 0; i < count; i++) {
    const phi = Math.random() * Math.PI;
    const theta = 2 * Math.PI * Math.random();
    const r = (50 + Math.random() * 40) * (0.85 + Math.random() * 0.3);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const colorVariation = (Math.random() - 0.5) * 0.3;
    colors[i * 3] = baseColor.r + colorVariation;
    colors[i * 3 + 1] = baseColor.g + colorVariation;
    colors[i * 3 + 2] = baseColor.b + colorVariation;

    sizes[i] = Math.random() * 4 + 2;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 3.0,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    depthWrite: false,
  });

  return new THREE.Points(geometry, material);
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x104A6F, 0.002);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
    camera.position.set(0, 0, 160);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    canvasRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const particles = createParticles();
    scene.add(particles);

    const sentinels = createSentinelParticles();
    scene.add(sentinels);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.0005;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.0005;
    };
    document.addEventListener('mousemove', onMouseMove);

    let time = 0;
    const rotationSpeed = 0.0003;

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      time += 0.005;

      particles.rotation.y += rotationSpeed;
      particles.rotation.x = Math.sin(time * 0.2) * 0.05;
      particles.rotation.y += mouseX * 0.05;
      particles.rotation.x += mouseY * 0.05;

      sentinels.rotation.y -= rotationSpeed * 1.5;
      sentinels.rotation.z = Math.cos(time * 0.3) * 0.02;
      sentinels.rotation.y += mouseX * 0.08;
      sentinels.rotation.x += mouseY * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      scene.remove(particles);
      scene.remove(sentinels);
      particles.geometry.dispose();
      (particles.material as THREE.Material).dispose();
      sentinels.geometry.dispose();
      (sentinels.material as THREE.Material).dispose();
      if (canvasRef.current && renderer.domElement.parentNode === canvasRef.current) {
        canvasRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
      }}
    />
  );
}
