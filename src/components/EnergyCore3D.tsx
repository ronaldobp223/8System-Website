import { useEffect, useRef } from "react";
import * as THREE from "three";

interface EnergyCore3DProps {
  className?: string;
  compact?: boolean;
}

/**
 * 3D Energy Core Figure-8 (Lemniscate / Infinity ribbon) with slow orbital rings
 * and subtle particle field. Lazy-loaded via React.lazy so Three.js never blocks FCP.
 */
export default function EnergyCore3D({ className = "", compact = false }: EnergyCore3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = compact ? 7.2 : 6.4;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Parametric 3D Figure-8 / Infinity curve (Gerono lemniscate with subtle Z wave)
    class FigureEightCurve extends THREE.Curve<THREE.Vector3> {
      constructor() {
        super();
      }
      getPoint(t: number): THREE.Vector3 {
        const a = t * Math.PI * 2;
        const scale = 1.55;
        const y = Math.sin(a) * scale;
        const x = Math.sin(a) * Math.cos(a) * scale * 1.15;
        const z = Math.cos(a * 2) * 0.32;
        return new THREE.Vector3(x, y, z);
      }
    }

    const curve = new FigureEightCurve();
    const tubeGeo = new THREE.TubeGeometry(curve, 160, 0.21, 28, true);

    // Vertex colors transitioning Cyber Cyan -> Electric Blue -> Neon Purple
    const pos = tubeGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cCyan = new THREE.Color("#22D3EE");
    const cBlue = new THREE.Color("#2563EB");
    const cPurple = new THREE.Color("#7C3AED");
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const t = THREE.MathUtils.clamp((y + 1.65) / 3.3, 0, 1);
      if (t < 0.5) {
        tmp.lerpColors(cPurple, cBlue, t * 2);
      } else {
        tmp.lerpColors(cBlue, cCyan, (t - 0.5) * 2);
      }
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    tubeGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const coreMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      metalness: 0.45,
      roughness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      emissive: new THREE.Color("#1d4ed8"),
      emissiveIntensity: 0.35,
    });

    const coreMesh = new THREE.Mesh(tubeGeo, coreMat);
    group.add(coreMesh);

    // Inner glowing wireframe shell
    const wireGeo = new THREE.TubeGeometry(curve, 96, 0.245, 10, true);
    const wireMat = new THREE.MeshBasicMaterial({
      color: "#22D3EE",
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    group.add(new THREE.Mesh(wireGeo, wireMat));

    // Dual slow orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.012, 12, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: "#2563EB",
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.52, 0.009, 12, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: "#7C3AED",
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.22, 0);
    group.add(ring2);

    // Subtle energy particles
    const particleCount = compact ? 70 : 120;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: "#22D3EE",
      size: 0.036,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Lighting
    const ambient = new THREE.AmbientLight("#94A3B8", 0.9);
    scene.add(ambient);
    const light1 = new THREE.PointLight("#22D3EE", 22, 15);
    light1.position.set(3.2, 2.8, 3.5);
    scene.add(light1);
    const light2 = new THREE.PointLight("#7C3AED", 22, 15);
    light2.position.set(-3.2, -2.5, 3.0);
    scene.add(light2);
    const light3 = new THREE.DirectionalLight("#F8FAFC", 1.2);
    light3.position.set(0, 4, 4);
    scene.add(light3);

    // Gentle pointer parallax
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (targetX - group.rotation.y) * 0.04;
      group.rotation.x += (targetY - group.rotation.x) * 0.04;
      coreMesh.rotation.y = Math.sin(t * 0.45) * 0.25;
      coreMesh.position.y = Math.sin(t * 0.9) * 0.08;

      ring1.rotation.z = t * 0.16;
      ring2.rotation.z = -t * 0.11;
      particles.rotation.y = t * 0.04;
      particles.rotation.x = Math.sin(t * 0.08) * 0.1;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      tubeGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [compact]);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
