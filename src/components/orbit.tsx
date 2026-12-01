"use client";

import { useEffect, useRef, useState } from "react";
import { Braces, BrainCircuit, MoveUpRight, Pause, Play } from "lucide-react";

// A Fibonacci sphere, rendered without a 3D dependency. Coordinates are deterministic.
const nodes = Array.from({ length: 560 }, (_, i) => {
  const y = 1 - (i / 559) * 2;
  const radius = Math.sqrt(1 - y * y);
  const angle = Math.PI * (3 - Math.sqrt(5)) * i;
  return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
});

export function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [mode, setMode] = useState<"ai" | "web">("ai");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      angle = 0.35,
      visible = true,
      size = 500;
    function resize() {
      if (!element) return;
      size = element.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      element.width = size * dpr;
      element.height = size * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);
      const scale = size * 0.345;
      const rotation = angle + pointer.current.x * 0.2;
      const tilt = -0.22 + pointer.current.y * 0.15;
      const mapped = nodes
        .map((p) => {
          const x = p.x * Math.cos(rotation) - p.z * Math.sin(rotation);
          const z = p.x * Math.sin(rotation) + p.z * Math.cos(rotation);
          const y = p.y * Math.cos(tilt) - z * Math.sin(tilt);
          const depth = p.y * Math.sin(tilt) + z * Math.cos(tilt);
          const perspective = 2.9 / (2.9 - depth * 0.28);
          return {
            x: size / 2 + x * scale * perspective,
            y: size / 2 + y * scale * perspective,
            z: depth,
          };
        })
        .sort((a, b) => a.z - b.z);
      mapped.forEach((p) => {
        const opacity = 0.15 + ((p.z + 1) / 2) * 0.8;
        ctx.fillStyle =
          mode === "ai"
            ? `rgba(58, 89, 221, ${opacity})`
            : `rgba(33, 144, 142, ${opacity})`;
        ctx.beginPath();
        ctx.arc(
          p.x,
          p.y,
          (1.1 + (p.z + 1) * 0.65) * (size / 500),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      });
      ctx.strokeStyle =
        mode === "ai" ? "rgba(70,106,225,.17)" : "rgba(33,144,142,.17)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(
        size / 2,
        size / 2,
        scale * 1.19,
        scale * 0.34,
        -0.46,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
    let previous = 0;
    function animate(time: number) {
      if (
        visible &&
        !document.hidden &&
        !paused &&
        !reduced.matches &&
        time - previous > 30
      ) {
        angle += 0.0035;
        draw();
        previous = time;
      }
      frame = requestAnimationFrame(animate);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibility.observe(element);
    const mediaChange = () => draw();
    reduced.addEventListener("change", mediaChange);
    resize();
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      reduced.removeEventListener("change", mediaChange);
    };
  }, [mode, paused]);

  return (
    <div
      className={`orbit-scene orbit-${mode}`}
      data-paused={paused}
      onPointerMove={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (e.clientX - bounds.left) / bounds.width - 0.5,
          y: (e.clientY - bounds.top) / bounds.height - 0.5,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      <div className="orbit-grid" aria-hidden="true" />
      <span className="orbit-coordinate coordinate-top" aria-hidden="true">
        EXPLORER. CONNECTER. CONSTRUIRE.
      </span>
      <canvas ref={canvas} className="orbit-canvas" aria-hidden="true" />
      <div className="orbit-core" aria-hidden="true">
        <span>
          y<span>.</span>
        </span>
      </div>
      <div className="orbit-label label-ai">
        <span className="tiny-icon">
          <BrainCircuit size={21} />
        </span>
        <span>
          Intelligence artificielle<small>Comprendre les données.</small>
        </span>
      </div>
      <div className="orbit-label label-code">
        <span className="tiny-icon">
          <Braces size={21} />
        </span>
        <span>
          Produits web<small>Donner vie aux idées.</small>
        </span>
        <MoveUpRight size={15} />
      </div>
      <div className="orbit-controls">
        <div
          className="orbit-switch"
          role="group"
          aria-label="Univers de l’animation"
        >
          <button
            type="button"
            aria-pressed={mode === "ai"}
            onClick={() => setMode("ai")}
          >
            IA & Data
          </button>
          <button
            type="button"
            aria-pressed={mode === "web"}
            onClick={() => setMode("web")}
          >
            Web & produit
          </button>
        </div>
        <button
          type="button"
          className="orbit-pause"
          aria-label={
            paused ? "Reprendre l’animation" : "Mettre l’animation en pause"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
      <span className="orbit-coordinate coordinate-bottom" aria-hidden="true">
        DEUX UNIVERS. UNE MÊME CURIOSITÉ.
      </span>
    </div>
  );
}
