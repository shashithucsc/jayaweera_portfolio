'use client';

import { useEffect, useRef } from 'react';

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Current offset away from the cursor. */
  ox: number;
  oy: number;
  r: number;
  alpha: number;
  /** 0–1, how strongly the cursor is lighting this dot. */
  glow: number;
  color: string;
}

const COLORS = ['#f472b6', '#fbcfe8', '#c4b5fd'];
const REACH = 150; // px around the cursor that affects dots
const PUSH = 26; // px a dot moves away at most
const LIGHT_SIZE = 460;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Slow drifting dots and a soft light that follows the mouse. Decorative; sits behind the hero content. */
export default function HeroParticles() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const light = lightRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !light || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let frame = 0;
    let last = 0;
    let onScreen = true;
    const mouse = { x: 0, y: 0, inside: false };
    const glide = { x: 0, y: 0, opacity: 0 };

    const makeDot = (): Dot => ({
      x: rand(0, width),
      y: rand(0, height),
      vx: rand(-9, 9),
      vy: rand(-12, -4),
      ox: 0,
      oy: 0,
      r: rand(0.9, 2.3),
      alpha: rand(0.2, 0.5),
      glow: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const d of dots) {
        ctx.globalAlpha = Math.min(1, d.alpha + d.glow * 0.5);
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, d.r + d.glow * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const ease = 1 - Math.exp(-5 * dt);

      for (const d of dots) {
        // Wrap just outside the edges so dots never pop in or out of view.
        d.x = ((d.x + d.vx * dt + 10 + width + 20) % (width + 20)) - 10;
        d.y = ((d.y + d.vy * dt + 10 + height + 20) % (height + 20)) - 10;

        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy) || 1;
        const pull = mouse.inside ? Math.max(0, 1 - dist / REACH) : 0;
        d.ox += ((dx / dist) * pull * PUSH - d.ox) * ease;
        d.oy += ((dy / dist) * pull * PUSH - d.oy) * ease;
        d.glow += (pull - d.glow) * ease;
      }
      draw();

      glide.x += (mouse.x - glide.x) * ease;
      glide.y += (mouse.y - glide.y) * ease;
      glide.opacity += ((mouse.inside ? 1 : 0) - glide.opacity) * ease;
      light.style.opacity = glide.opacity.toFixed(3);
      light.style.transform = `translate3d(${glide.x - LIGHT_SIZE / 2}px, ${glide.y - LIGHT_SIZE / 2}px, 0)`;

      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    // Animate only while visible; browsers already pause animation frames in hidden tabs.
    const update = () => {
      if (reduced.matches || !onScreen) {
        stop();
        if (reduced.matches) {
          light.style.opacity = '0';
          draw();
        }
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const { width: w, height: h } = wrap.getBoundingClientRect();
      if (!w || !h) return;
      dots.forEach((d) => {
        d.x *= w / width;
        d.y *= h / height;
      });
      width = w;
      height = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 768 ? 15 : 35;
      dots = dots.slice(0, count);
      while (dots.length < count) dots.push(makeDot());
      draw();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = wrap.getBoundingClientRect();
      const wasInside = mouse.inside;
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
      mouse.inside = mouse.x >= 0 && mouse.x <= box.width && mouse.y >= 0 && mouse.y <= box.height;
      // Fade in where the cursor enters instead of sliding across the hero.
      if (mouse.inside && !wasInside && glide.opacity < 0.05) {
        glide.x = mouse.x;
        glide.y = mouse.y;
      }
    };
    const onLeave = () => {
      mouse.inside = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });

    resize();
    update();
    resizeObserver.observe(wrap);
    visibility.observe(wrap);
    reduced.addEventListener('change', update);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      reduced.removeEventListener('change', update);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        ref={lightRef}
        className="absolute top-0 left-0 rounded-full opacity-0"
        style={{
          width: LIGHT_SIZE,
          height: LIGHT_SIZE,
          background: 'radial-gradient(circle, rgba(244, 114, 182, 0.13), rgba(196, 181, 253, 0.05) 45%, transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
