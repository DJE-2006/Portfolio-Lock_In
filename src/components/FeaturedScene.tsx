"use client";

import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

export interface ScenePointer {
  /** -1 (left) … 1 (right) */
  x: number;
  /** -1 (top) … 1 (bottom) */
  y: number;
  /** Pointer is over (or keyboard focus is on) the card. */
  active: boolean;
}

interface FeaturedSceneProps {
  pointer: RefObject<ScenePointer>;
}

function themeColors() {
  const css = getComputedStyle(document.documentElement);
  return {
    signal: new THREE.Color(css.getPropertyValue("--signal").trim() || "#c2391a"),
    ink: new THREE.Color(css.getPropertyValue("--ink").trim() || "#1b1915"),
  };
}

/**
 * The small object inside the hero's featured-work card: a faceted core in the signal
 * colour, a wireframe shell, and a bead running round a tilted ring.
 * It turns slowly while on screen, speeds up and leans toward the pointer on hover,
 * and stops rendering when it is off screen or the tab is hidden.
 * Reduced motion: one still frame, redrawn only on resize or theme change.
 */
export default function FeaturedScene({ pointer }: FeaturedSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      // No WebGL: the card keeps its grid and caption, with a short note in the frame.
      host.classList.add("is-ready", "is-failed");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
    camera.position.set(0, 0, 7);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x6b6253, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(-3, 4, 5);
    scene.add(key);

    const rig = new THREE.Group();
    scene.add(rig);

    const coreMat = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.05, flatShading: true });
    const core = new THREE.Mesh(new THREE.DodecahedronGeometry(0.78, 0), coreMat);
    rig.add(core);

    const shellMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.22 });
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.12, 1), shellMat);
    rig.add(shell);

    const ringMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.008, 6, 160), ringMat);
    const ringPivot = new THREE.Group();
    ringPivot.rotation.set(1.15, 0.25, -0.35);
    ringPivot.add(ring);
    rig.add(ringPivot);

    const beadMat = new THREE.MeshStandardMaterial({ roughness: 0.4 });
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), beadMat);
    ringPivot.add(bead);

    const applyTheme = () => {
      const { signal, ink } = themeColors();
      coreMat.color.copy(signal);
      beadMat.color.copy(signal);
      shellMat.color.copy(ink);
      ringMat.color.copy(ink);
    };
    applyTheme();

    let firstFrame = false;
    const render = () => {
      renderer.render(scene, camera);
      if (!firstFrame) {
        firstFrame = true;
        host.classList.add("is-ready");
      }
    };

    // Motion state: eased speed and lean so hover changes never snap.
    let spin = 0;
    let speed = 0.22;
    let leanX = 0;
    let leanY = 0;
    let last = performance.now();
    let frame = 0;
    let visible = false;

    const pose = (t: number) => {
      bead.position.set(Math.cos(t * 1.4) * 1.62, Math.sin(t * 1.4) * 1.62, 0);
      rig.rotation.set(0.18 + leanX, spin + leanY, 0);
      rig.position.y = Math.sin(t * 0.8) * 0.06;
      core.rotation.set(t * 0.21, t * 0.17, 0);
      shell.rotation.set(-t * 0.07, -t * 0.11, 0);
    };

    const loop = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const p = pointer.current;
      const k = 1 - Math.exp(-dt * 6);
      speed += ((p?.active ? 0.75 : 0.22) - speed) * k;
      leanX += ((p?.active ? p.y * 0.35 : 0) - leanX) * k;
      leanY += ((p?.active ? p.x * 0.55 : 0) - leanY) * k;
      spin += speed * dt;
      pose(now / 1000);
      render();
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced) {
        pose(0.8);
        render();
        return;
      }
      if (!frame && visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reduced || !frame) {
        pose(0.8);
        render();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.1 },
    );
    io.observe(host);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    const themeWatch = new MutationObserver(() => {
      applyTheme();
      if (reduced || !frame) render();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      themeWatch.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
      host.classList.remove("is-ready");
    };
  }, [pointer]);

  return (
    <div ref={hostRef} className="featured-scene" aria-hidden="true">
      <span className="featured-scene-fallback">3D preview unavailable</span>
    </div>
  );
}
