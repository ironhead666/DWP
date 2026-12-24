import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: 'cyan' | 'blue';
}

interface HeroParticleMeshProps {
  /** Ref to the parent hero section used for pointer tracking. */
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Interactive canvas particle network & subtle neon glow mesh reacting to cursor movement.
 * Automatically adapts colors for Dark and Light themes and respects prefers-reduced-motion.
 */
export const HeroParticleMesh: React.FC<HeroParticleMeshProps> = ({ containerRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let isDark = document.documentElement.classList.contains('dark');

    // Smoothly interpolated pointer position
    const targetPointer = { x: -9999, y: -9999, active: false };
    const pointer = { x: -9999, y: -9999 };

    let particles: Particle[] = [];

    const createParticles = () => {
      const count = Math.max(24, Math.min(62, Math.round((width * height) / 14000)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.4 + Math.random() * 1.6,
        hue: idx % 3 === 0 ? 'blue' : 'cyan',
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) {
        createParticles();
      } else {
        for (const p of particles) {
          p.x = Math.min(width, Math.max(0, p.x));
          p.y = Math.min(height, Math.max(0, p.y));
        }
      }
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Ease pointer toward target for silky motion
      if (targetPointer.active) {
        if (pointer.x < -1000) {
          pointer.x = targetPointer.x;
          pointer.y = targetPointer.y;
        } else {
          pointer.x += (targetPointer.x - pointer.x) * 0.085;
          pointer.y += (targetPointer.y - pointer.y) * 0.085;
        }
      } else {
        pointer.x += (-9999 - pointer.x) * 0.02;
        pointer.y += (-9999 - pointer.y) * 0.02;
      }

      // Soft neon cursor glow mesh
      if (targetPointer.active && pointer.x > -200 && pointer.y > -200) {
        const glowRadius = 260;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          glowRadius
        );
        if (isDark) {
          grad.addColorStop(0, 'rgba(6, 182, 212, 0.22)');
          grad.addColorStop(0.45, 'rgba(37, 99, 235, 0.10)');
          grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
        } else {
          grad.addColorStop(0, 'rgba(6, 182, 212, 0.16)');
          grad.addColorStop(0.45, 'rgba(37, 99, 235, 0.08)');
          grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const maxLinkDist = 138;
      const pointerLinkDist = 175;

      // Advance particles
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          // Subtle parallax deflection when mouse glides close
          if (targetPointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < 150 * 150) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 150) * 0.24;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;
        }
      }

      // Draw inter-particle mesh filaments
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * (isDark ? 0.26 : 0.2);
            ctx.strokeStyle =
              a.hue === 'cyan' && b.hue === 'cyan'
                ? `rgba(6, 182, 212, ${alpha.toFixed(3)})`
                : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Draw subtle interactive link toward pointer
        if (targetPointer.active && pointer.x > -200) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < pointerLinkDist) {
            const alpha = (1 - pdist / pointerLinkDist) * (isDark ? 0.52 : 0.36);
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing particle nodes
      for (const p of particles) {
        const nearMouse =
          targetPointer.active &&
          Math.hypot(p.x - pointer.x, p.y - pointer.y) < 160;
        ctx.beginPath();
        ctx.arc(p.x, p.y, nearMouse ? p.r * 1.45 : p.r, 0, Math.PI * 2);
        if (p.hue === 'cyan') {
          ctx.fillStyle = isDark
            ? nearMouse
              ? 'rgba(34, 211, 238, 0.95)'
              : 'rgba(6, 182, 212, 0.7)'
            : nearMouse
              ? 'rgba(6, 182, 212, 0.9)'
              : 'rgba(6, 182, 212, 0.55)';
        } else {
          ctx.fillStyle = isDark
            ? nearMouse
              ? 'rgba(96, 165, 250, 0.95)'
              : 'rgba(37, 99, 235, 0.72)'
            : nearMouse
              ? 'rgba(37, 99, 235, 0.85)'
              : 'rgba(37, 99, 235, 0.5)';
        }
        ctx.fill();
      }
    };

    const loop = () => {
      renderFrame();
      if (!prefersReduced) {
        raf = requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetPointer.x = e.clientX - rect.left;
      targetPointer.y = e.clientY - rect.top;
      targetPointer.active = true;
    };

    const handlePointerLeave = () => {
      targetPointer.active = false;
    };

    resize();
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (prefersReduced) renderFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    loop();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
