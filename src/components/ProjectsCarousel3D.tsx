"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "@/lib/smoothScroll";
import type { Accent, Project, ProjectCategory } from "@/lib/types";

/** Card colours per accent: [glow, base]. */
const ACCENT: Record<Accent, [string, string]> = {
  purple: ["#4d4dff", "#0a0a6e"],
  cyan: ["#ff0066", "#3d0032"],
  pink: ["#ff1aa8", "#33004a"],
  red: ["#ff3355", "#3d0014"],
};
const CATEGORY: Record<ProjectCategory, string> = { web: "WEB DEV", ai: "AI · AUTOMATION", design: "DESIGN" };

const CARD_W = 2.2;
const CARD_H = 2.9;
const TEX_W = 512;
const TEX_H = 676;
const SCROLL_PER_CARD = 0.6; // viewport heights of scrolling per project

const pad2 = (n: number) => String(n).padStart(2, "0");

function cssFont(variable: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim() || "sans-serif";
}

/** Draws one project as a glowing card onto a canvas and returns it as a texture. */
function makeCardTexture(project: Project, index: number, total: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d")!;
  const [glow, base] = ACCENT[project.tags[0]?.accent ?? "purple"];
  const display = cssFont("--font-display");
  const body = cssFont("--font-body");
  const pad = 40;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(4, 4, TEX_W - 8, TEX_H - 8, 40);
  ctx.clip();

  const bg = ctx.createLinearGradient(0, 0, TEX_W, TEX_H);
  bg.addColorStop(0, base);
  bg.addColorStop(1, "#07001a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  const halo = ctx.createRadialGradient(TEX_W / 2, TEX_H * 0.37, 8, TEX_W / 2, TEX_H * 0.37, 250);
  halo.addColorStop(0, `${glow}b0`);
  halo.addColorStop(1, `${glow}00`);
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;
  for (let x = 32; x < TEX_W; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, TEX_H);
    ctx.stroke();
  }
  for (let y = 32; y < TEX_H; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(TEX_W, y);
    ctx.stroke();
  }

  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = `600 24px ${display}`;
  ctx.textAlign = "left";
  ctx.fillText(`${pad2(index + 1)} / ${pad2(total)}`, pad, 56);
  ctx.textAlign = "right";
  ctx.fillStyle = glow;
  ctx.font = `700 20px ${body}`;
  ctx.fillText(CATEGORY[project.category], TEX_W - pad, 56);

  ctx.textAlign = "center";
  ctx.font = "150px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
  ctx.fillText(project.icon, TEX_W / 2, TEX_H * 0.37);

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  let size = 50;
  do {
    ctx.font = `700 ${size}px ${display}`;
    size -= 2;
  } while (ctx.measureText(project.name).width > TEX_W - pad * 2 && size > 24);
  ctx.fillText(project.name, pad, TEX_H - 128);

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.font = `500 22px ${body}`;
  ctx.fillText(project.tags.map((t) => t.label).join("  ·  "), pad, TEX_H - 74);
  ctx.restore();

  ctx.lineWidth = 5;
  ctx.strokeStyle = glow;
  ctx.beginPath();
  ctx.roundRect(4, 4, TEX_W - 8, TEX_H - 8, 40);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeParticles(count: number): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [new THREE.Color("#5c5cff"), new THREE.Color("#ff0066"), new THREE.Color("#ff4d8f"), new THREE.Color("#ffffff")];
  for (let i = 0; i < count; i++) {
    const r = 5 + Math.random() * 6;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions.set([r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.6, r * Math.sin(phi) * Math.sin(theta) - 2], i * 3);
    colors.set(palette[i % palette.length].toArray(), i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.75, depthWrite: false });
  return new THREE.Points(geometry, material);
}

interface Props {
  projects: Project[];
}

/**
 * Pinned 3D carousel: project cards orbit on a ring; scrolling (GSAP ScrollTrigger + Lenis)
 * rotates the ring one project at a time while the side panel shows the front project.
 */
export default function ProjectsCarousel3D({ projects }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const goToRef = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = projects.length;

  // Three.js scene + ScrollTrigger pin
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const stage = stageRef.current;
    const wrap = canvasWrapRef.current;
    if (!stage || !wrap || total === 0) return;

    let disposed = false;
    const cleanups: (() => void)[] = [];

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.className = "p3d-gl";
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const baseCamZ = 9.6;
    camera.position.set(0, 0.5, baseCamZ);
    camera.lookAt(0, 0, 0);

    const step = (Math.PI * 2) / total;
    const radius = Math.max(3.3, (total * (CARD_W + 0.8)) / (Math.PI * 2));

    const ring = new THREE.Group();
    scene.add(ring);

    const cardGeometry = new THREE.PlaneGeometry(CARD_W, CARD_H);
    const cards: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];

    // Decorative centre crystal + orbit line + particles
    const crystal = new THREE.Group();
    const outerGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.05, 1));
    const innerGeo = new THREE.WireframeGeometry(new THREE.OctahedronGeometry(0.55, 0));
    const outerMat = new THREE.LineBasicMaterial({ color: "#ff0066", transparent: true, opacity: 0.55 });
    const innerMat = new THREE.LineBasicMaterial({ color: "#5c5cff", transparent: true, opacity: 0.8 });
    crystal.add(new THREE.LineSegments(outerGeo, outerMat), new THREE.LineSegments(innerGeo, innerMat));
    crystal.position.y = 0.1;
    scene.add(crystal);

    const orbitGeo = new THREE.RingGeometry(radius - 0.01, radius + 0.01, 128);
    const orbitMat = new THREE.MeshBasicMaterial({ color: "#ff4d8f", transparent: true, opacity: 0.35, side: THREE.DoubleSide });
    const orbit = new THREE.Mesh(orbitGeo, orbitMat);
    orbit.rotation.x = -Math.PI / 2;
    orbit.position.y = -CARD_H / 2 - 0.25;
    scene.add(orbit);

    const particles = makeParticles(420);
    scene.add(particles);

    // Cards need the web fonts loaded before their text is painted onto canvas.
    void document.fonts.ready.then(() => {
      if (disposed) return;
      projects.forEach((project, i) => {
        const material = new THREE.MeshBasicMaterial({ map: makeCardTexture(project, i, total), transparent: true });
        const mesh = new THREE.Mesh(cardGeometry, material);
        const angle = i * step;
        mesh.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
        mesh.rotation.y = angle;
        mesh.userData.index = i;
        ring.add(mesh);
        cards.push(mesh);
      });
    });

    // Scroll → which project is in front (float, 0 … total-1)
    const state = { target: 0, current: 0, mouseX: 0, mouseY: 0, tiltX: 0, tiltY: 0, visible: true, last: -1 };
    const trigger = ScrollTrigger.create({
      trigger: stage,
      start: "top top",
      end: () => `+=${Math.max(1, total - 1) * window.innerHeight * SCROLL_PER_CARD}`,
      pin: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        state.target = self.progress * (total - 1);
      },
    });
    ScrollTrigger.refresh();

    goToRef.current = (i: number) => {
      const p = total > 1 ? i / (total - 1) : 0;
      scrollToTarget(trigger.start + p * (trigger.end - trigger.start) + 2);
    };

    // Sizing
    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = baseCamZ + Math.max(0, 1.25 - camera.aspect) * 4;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    cleanups.push(() => ro.disconnect());

    // Only render while on screen
    const io = new IntersectionObserver(([entry]) => (state.visible = entry.isIntersecting), { rootMargin: "120px" });
    io.observe(stage);
    cleanups.push(() => io.disconnect());

    // Mouse tilt, hover cursor, click-to-focus
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pick = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(cards, false)[0]?.object;
    };
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      state.mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      state.mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      renderer.domElement.style.cursor = pick(e) ? "pointer" : "";
    };
    const onLeave = () => {
      state.mouseX = 0;
      state.mouseY = 0;
    };
    const onClick = (e: PointerEvent) => {
      const hit = pick(e);
      if (hit) goToRef.current(hit.userData.index as number);
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    renderer.domElement.addEventListener("click", onClick);
    cleanups.push(() => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      renderer.domElement.removeEventListener("click", onClick);
    });

    // Render loop on GSAP's ticker (same clock as Lenis)
    const worldPos = new THREE.Vector3();
    const targetScale = new THREE.Vector3();
    const tick = (time: number) => {
      if (!state.visible) return;
      state.current += (state.target - state.current) * 0.09;
      state.tiltX += (state.mouseY * 0.12 - state.tiltX) * 0.06;
      state.tiltY += (state.mouseX * 0.25 - state.tiltY) * 0.06;

      ring.rotation.y = -state.current * step + state.tiltY;
      ring.rotation.x = state.tiltX;
      orbit.rotation.z = ring.rotation.y;

      const front = Math.round(state.current);
      cards.forEach((card, i) => {
        card.getWorldPosition(worldPos);
        const depth = (worldPos.z + radius) / (radius * 2); // 0 = back, 1 = front
        const isFront = i === front;
        card.material.opacity = 0.18 + Math.pow(depth, 1.6) * 0.82;
        const scale = isFront ? 1.08 : 0.94;
        card.scale.lerp(targetScale.set(scale, scale, 1), 0.1);
        card.position.y = isFront ? Math.sin(time * 1.6) * 0.08 + 0.05 : 0;
        card.renderOrder = Math.round(depth * 100);
      });

      crystal.rotation.y = time * 0.35;
      crystal.rotation.x = time * 0.18;
      particles.rotation.y = time * 0.02 + state.current * 0.05;

      if (front !== state.last) {
        state.last = front;
        setActive(Math.min(Math.max(front, 0), total - 1));
      }
      renderer.render(scene, camera);
    };
    gsap.ticker.add(tick);

    return () => {
      disposed = true;
      gsap.ticker.remove(tick);
      trigger.kill(true);
      cleanups.forEach((fn) => fn());
      cards.forEach((c) => {
        c.material.map?.dispose();
        c.material.dispose();
      });
      cardGeometry.dispose();
      outerGeo.dispose();
      innerGeo.dispose();
      outerMat.dispose();
      innerMat.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      particles.geometry.dispose();
      (particles.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [projects, total]);

  // Animate the info panel whenever the front project changes
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const tween = gsap.fromTo(
      panel.querySelectorAll("[data-anim]"),
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power3.out" },
    );
    return () => {
      tween.kill();
    };
  }, [active]);

  const project = projects[active];
  if (!project) return null;

  const openLink = (url?: string) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    // Outer wrapper is owned by React: ScrollTrigger's pin inserts a "pin-spacer" div around
    // .p3d-stage, so React must never need to remove .p3d-stage from its original parent.
    <div className="p3d-wrap">
    <div className="p3d-stage" ref={stageRef}>
      <div className="p3d-canvas" ref={canvasWrapRef} aria-hidden="true" />

      <div className="p3d-panel" ref={panelRef} aria-live="polite">
        <div className="p3d-count" data-anim>
          <span>{pad2(active + 1)}</span> / {pad2(total)}
        </div>
        <div className="project-tags" data-anim>
          {project.tags.map((tag) => (
            <span key={tag.label} className={`tag ${tag.accent}`}>
              {tag.label}
            </span>
          ))}
        </div>
        <h3 className="p3d-name" data-anim>
          {project.name}
        </h3>
        <p className="p3d-desc" data-anim>
          {project.desc}
        </p>
        <div className="project-actions" data-anim>
          <button type="button" className="proj-btn fill" onClick={() => openLink(project.liveUrl)}>
            Live Preview ↗
          </button>
          <button type="button" className="proj-btn outline" onClick={() => openLink(project.githubUrl)}>
            GitHub
          </button>
        </div>

        <div className="p3d-dots" role="group" aria-label="Choose a project">
          {projects.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className={`p3d-dot${i === active ? " active" : ""}`}
              aria-label={`Show ${p.name}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goToRef.current(i)}
            />
          ))}
        </div>
        {total > 1 && <div className="p3d-hint">Scroll or click a card to explore ↓</div>}
      </div>
    </div>
    </div>
  );
}
