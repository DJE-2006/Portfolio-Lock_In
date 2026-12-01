"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "@/lib/smoothScroll";
import { CATEGORY_LABEL, pad2 } from "@/lib/data";
import type { Project } from "@/lib/types";
import ProjectLinks from "./ProjectLinks";

const CARD_W = 2.2;
const CARD_H = 2.9;
const TEX_W = 512;
const TEX_H = 676;
const SCROLL_PER_CARD = 0.6; // viewport heights of scrolling per project

/** Cards are printed index cards: same paper and ink in both themes, like a real object on the desk. */
const PAPER = "#f6f1e6";
const INK = "#1b1915";
const INK_SOFT = "#6d675b";
const RULE = "#d8cfbd";
const SIGNAL = "#d4401f";

function cssFont(variable: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim() || "serif";
}

/** Wraps text onto at most `maxLines` lines that fit `width`. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, maxLines: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > width && line) {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) break;
    } else {
      line = test;
    }
  }
  if (lines.length < maxLines && line) lines.push(line);
  if (lines.length === maxLines && words.join(" ") !== lines.join(" ")) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "") + "…";
  }
  return lines;
}

/** Draws one project as a ruled index card onto a canvas and returns it as a texture. */
function makeCardTexture(project: Project, index: number, total: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d")!;
  const display = cssFont("--font-display");
  const body = cssFont("--font-body");
  const mono = cssFont("--font-mono");
  const pad = 40;

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Index-card ruling: one red header line, faint blue-grey rules below.
  ctx.fillStyle = SIGNAL;
  ctx.fillRect(0, 104, TEX_W, 2);
  ctx.fillStyle = RULE;
  for (let y = 150; y < TEX_H - 20; y += 38) ctx.fillRect(0, y, TEX_W, 1);

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = INK_SOFT;
  ctx.font = `500 20px ${mono}`;
  ctx.textAlign = "left";
  ctx.fillText(`No. ${pad2(index + 1)} / ${pad2(total)}`, pad, 70);
  ctx.textAlign = "right";
  ctx.fillText(CATEGORY_LABEL[project.category].toUpperCase(), TEX_W - pad, 70);

  // Big index numeral
  ctx.textAlign = "left";
  ctx.fillStyle = SIGNAL;
  ctx.font = `400 150px ${display}`;
  ctx.fillText(pad2(index + 1), pad - 6, 300);

  ctx.fillStyle = INK;
  let size = 48;
  do {
    ctx.font = `400 ${size}px ${display}`;
    size -= 2;
  } while (ctx.measureText(project.name).width > TEX_W - pad * 2 && size > 26);
  ctx.fillText(project.name, pad, 410);

  ctx.fillStyle = INK_SOFT;
  ctx.font = `400 22px ${body}`;
  wrap(ctx, project.desc, TEX_W - pad * 2, 4).forEach((l, i) => ctx.fillText(l, pad, 464 + i * 38));

  ctx.fillStyle = INK;
  ctx.font = `500 18px ${mono}`;
  ctx.fillText(project.tags.join("  /  "), pad, TEX_H - 36);

  ctx.strokeStyle = "rgba(27,25,21,0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, TEX_W - 2, TEX_H - 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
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

    // Faint orbit line the cards travel on
    const orbitGeo = new THREE.RingGeometry(radius - 0.006, radius + 0.006, 160);
    const orbitMat = new THREE.MeshBasicMaterial({ color: "#8a8272", transparent: true, opacity: 0.45, side: THREE.DoubleSide });
    const orbit = new THREE.Mesh(orbitGeo, orbitMat);
    orbit.rotation.x = -Math.PI / 2;
    orbit.position.y = -CARD_H / 2 - 0.25;
    scene.add(orbit);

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
    const tick = () => {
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
        card.position.y = isFront ? 0.05 : 0;
        card.renderOrder = Math.round(depth * 100);
      });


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
      orbitGeo.dispose();
      orbitMat.dispose();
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
        <p className="project-tags" data-anim>
          {CATEGORY_LABEL[project.category]} — {project.tags.join(" · ")}
        </p>
        <h3 className="p3d-name" data-anim>
          {project.name}
        </h3>
        <p className="p3d-desc" data-anim>
          {project.desc}
        </p>
        <div data-anim>
          <ProjectLinks project={project} />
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
        {total > 1 && <div className="p3d-hint">Scroll to flip through, or click a card</div>}
      </div>
    </div>
    </div>
  );
}
