"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const LOGO_PALETTE = [
  "#10D95E", // emerald green
  "#06B6D4", // cyan
  "#2563EB", // electric blue
  "#8B5CF6", // violet
  "#EC4899", // magenta pink
];

export default function GalaxyBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1. Setup Scene, Camera, Renderer on crisp white canvas
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#FFFFFF");
    scene.fog = new THREE.FogExp2("#FFFFFF", 0.00035);

    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 5000);
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const isMobile = width < 768;
    const paletteColors = LOGO_PALETTE.map((hex) => new THREE.Color(hex));

    const getCircleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext("2d");

      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.4, "rgba(255,255,255,0.75)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(16, 16, 16, 0, Math.PI * 2);
      ctx.fill();

      return new THREE.CanvasTexture(canvas);
    };

    const circleTex = getCircleTexture();

    // 2. Ambient Spectrum Field (System 1)
    const fieldCount = isMobile ? 900 : 3200;
    const fieldGeo = new THREE.BufferGeometry();
    const fieldPos = new Float32Array(fieldCount * 3);
    const fieldColors = new Float32Array(fieldCount * 3);

    for (let i = 0; i < fieldCount; i++) {
      fieldPos[i * 3] = (Math.random() - 0.5) * 3200;
      fieldPos[i * 3 + 1] = (Math.random() - 0.5) * 3200;
      fieldPos[i * 3 + 2] = (Math.random() - 0.5) * 3200 - 800;

      const c1 = paletteColors[i % paletteColors.length];
      const c2 = paletteColors[(i + 1) % paletteColors.length];
      const mixed = c1.clone().lerp(c2, Math.random());
      fieldColors[i * 3] = mixed.r;
      fieldColors[i * 3 + 1] = mixed.g;
      fieldColors[i * 3 + 2] = mixed.b;
    }
    fieldGeo.setAttribute("position", new THREE.BufferAttribute(fieldPos, 3));
    fieldGeo.setAttribute("color", new THREE.BufferAttribute(fieldColors, 3));

    const fieldMat = new THREE.PointsMaterial({
      size: 6,
      map: circleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    const field = new THREE.Points(fieldGeo, fieldMat);
    scene.add(field);

    // 3. Foreground Spectrum Sphere (System 2)
    const fgCount = isMobile ? 400 : 1400;
    const fgGeo = new THREE.BufferGeometry();
    const fgPos = new Float32Array(fgCount * 3);
    const fgColors = new Float32Array(fgCount * 3);

    for (let i = 0; i < fgCount; i++) {
      const r = Math.random() * 140 + 70;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);

      fgPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      fgPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      fgPos[i * 3 + 2] = r * Math.cos(phi);

      const c = paletteColors[i % paletteColors.length];
      fgColors[i * 3] = c.r;
      fgColors[i * 3 + 1] = c.g;
      fgColors[i * 3 + 2] = c.b;
    }
    fgGeo.setAttribute("position", new THREE.BufferAttribute(fgPos, 3));
    fgGeo.setAttribute("color", new THREE.BufferAttribute(fgColors, 3));

    const fgMat = new THREE.PointsMaterial({
      size: 4.5,
      map: circleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const foreground = new THREE.Points(fgGeo, fgMat);
    scene.add(foreground);

    // 4. Parallax & Scroll setup
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event) => {
      mouseX = event.clientX - width / 2;
      mouseY = event.clientY - height / 2;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let scrollY = 0;
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", onResize, { passive: true });

    // 5. Animation Loop
    let reqId;
    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      field.rotation.y = time * 0.008;
      field.rotation.x = time * 0.004;

      foreground.rotation.y = time * 0.025;
      foreground.rotation.z = time * 0.01;

      targetX = mouseX * 0.04;
      targetY = mouseY * 0.04;

      camera.position.x += (targetX - camera.position.x) * 0.02;
      camera.position.y += (-targetY - camera.position.y) * 0.02;

      const targetZ = 400 - scrollY * 0.15;
      camera.position.z += (targetZ - camera.position.z) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      fieldGeo.dispose();
      fieldMat.dispose();
      fgGeo.dispose();
      fgMat.dispose();
      circleTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-[-1] pointer-events-none bg-white">
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />
      {/* Soft radial white vignette to keep center content ultra-clean */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.92) 70%, #FFFFFF 100%)",
        }}
      />
    </div>
  );
}
