import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  temp: number; // 0 = cool electric blue, 1 = warm thermal accent
  life: number;
  maxLife: number;
}

export const ThermalCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: width * 0.5, y: height * 0.45, active: false };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const particleCount = Math.min(85, Math.max(40, Math.floor(width / 18)));
    const particles: Particle[] = [];

    const spawnParticle = (initial = false): Particle => {
      const y = Math.random() * height;
      const x = initial ? Math.random() * width : -20;
      return {
        x,
        y,
        vx: 0.45 + Math.random() * 0.85,
        vy: (Math.random() - 0.5) * 0.35,
        radius: 1.2 + Math.random() * 2.2,
        temp: Math.random(),
        life: 0,
        maxLife: 240 + Math.random() * 260,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(spawnParticle(true));
    }

    let time = 0;

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle animated isotherm waves (heat transfer flow lines)
      ctx.save();
      for (let line = 0; line < 5; line++) {
        ctx.beginPath();
        const baseY = height * (0.22 + line * 0.14);
        for (let x = 0; x <= width; x += 28) {
          const wave =
            Math.sin(x * 0.0045 + time + line * 0.9) * 26 +
            Math.cos(x * 0.0022 - time * 0.7 + line) * 14;
          const distMouse = mouse.active ? Math.hypot(x - mouse.x, baseY + wave - mouse.y) : 999;
          const thermalPush = distMouse < 180 ? ((180 - distMouse) / 180) * 18 : 0;
          const y = baseY + wave - thermalPush;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          line % 2 === 0
            ? 'rgba(56, 189, 248, 0.07)'
            : 'rgba(148, 163, 184, 0.045)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // Update and draw convective thermal particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Flow field curl
        const angle = Math.sin(p.x * 0.004 + time) * 0.45 + Math.cos(p.y * 0.005 - time) * 0.35;
        p.vx += Math.cos(angle) * 0.012;
        p.vy += Math.sin(angle) * 0.015 - 0.004; // slight buoyancy upward convection

        // Clamp velocity
        p.vx = Math.max(0.3, Math.min(1.8, p.vx));
        p.vy = Math.max(-0.9, Math.min(0.9, p.vy));

        // Mouse thermal interaction
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            const force = (150 - dist) / 150;
            p.vx += (dx / dist) * force * 0.09;
            p.vy += (dy / dist) * force * 0.09;
            p.temp = Math.min(1, p.temp + 0.02);
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        if (p.x > width + 30 || p.y < -30 || p.y > height + 30 || p.life > p.maxLife) {
          particles[i] = spawnParticle(false);
          continue;
        }

        // Color transitions from electric blue/cyan to subtle silver/amber thermal shimmer
        const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.65;
        const color =
          p.temp > 0.82
            ? `rgba(251, 146, 60, ${alpha * 0.72})`
            : p.temp > 0.45
            ? `rgba(56, 189, 248, ${alpha})`
            : `rgba(203, 213, 225, ${alpha * 0.7})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        // Connect nearby thermal nodes with faint mesh vectors
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 105) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 105) * 0.11})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
};
