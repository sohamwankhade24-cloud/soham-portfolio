import { useEffect, useRef } from 'react';

interface SphereNode {
  theta: number;
  phi: number;
  r: number;
  accent: 'cyan' | 'blue' | 'violet';
}

export function NeuralSphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fibonacci sphere lattice for uniform 3D distribution
    const total = 74;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const accents: SphereNode['accent'][] = ['cyan', 'cyan', 'blue', 'violet'];
    const nodes: SphereNode[] = Array.from({ length: total }, (_, i) => {
      const y = 1 - (i / (total - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const phi = Math.acos(y);
      return {
        theta,
        phi,
        r: 132 + (i % 3 === 0 ? 6 : 0) * radiusAtY,
        accent: accents[i % accents.length],
      };
    });

    let angleY = 0.4;
    let angleX = 0.25;
    let rafId = 0;

    const colorByAccent: Record<SphereNode['accent'], string> = {
      cyan: '34, 211, 238',
      blue: '59, 130, 246',
      violet: '167, 139, 250',
    };

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;

      if (!prefersReducedMotion) {
        angleY += 0.0045 + pointerRef.current.x * 0.004;
        angleX += 0.0018 + pointerRef.current.y * 0.003;
      }

      // Outer ambient halo
      const glow = ctx.createRadialGradient(cx, cy, 24, cx, cy, 178);
      glow.addColorStop(0, 'rgba(34, 211, 238, 0.16)');
      glow.addColorStop(0.55, 'rgba(59, 130, 246, 0.07)');
      glow.addColorStop(1, 'rgba(4, 7, 17, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      // Orbital wireframe rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angleY * 0.45);
      ctx.beginPath();
      ctx.ellipse(0, 0, 162, 54, 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, 156, 48, -0.58, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = nodes.map((node) => {
        const sx = node.r * Math.sin(node.phi) * Math.cos(node.theta);
        const sy = node.r * Math.cos(node.phi);
        const sz = node.r * Math.sin(node.phi) * Math.sin(node.theta);

        // Rotate around Y
        const x1 = sx * cosY - sz * sinY;
        const z1 = sx * sinY + sz * cosY;
        // Rotate around X
        const y2 = sy * cosX - z1 * sinX;
        const z2 = sy * sinX + z1 * cosX;

        const perspective = 360 / (360 - z2);
        return {
          x: cx + x1 * perspective,
          y: cy + y2 * perspective,
          z: z2,
          scale: perspective,
          accent: node.accent,
        };
      });

      // Draw geodesic connections
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 68) {
            const depthAlpha = Math.max(0.05, ((a.z + b.z) / 2 + 140) / 280);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${depthAlpha * 0.26})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Draw sorted nodes back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const pt of sorted) {
        const depth = Math.max(0.2, Math.min(1, (pt.z + 140) / 260));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.9 * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorByAccent[pt.accent]}, ${depth})`;
        ctx.fill();
      }

      // Central core emblem
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.9)';
      ctx.fill();

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      {/* Subtle geometric backdrop frame */}
      <div className="glass-panel absolute inset-4 rounded-full border-cyan-400/20 bg-slate-950/35" />
      <div className="absolute inset-9 rounded-full border border-dashed border-cyan-400/20" />

      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D-inspired AI neural sphere visualization"
        role="img"
        className="relative z-10 h-full w-full"
      />

      {/* Floating telemetry label */}
      <div className="glass-panel pointer-events-none absolute top-6 left-2 z-20 rounded-lg px-3 py-1.5 font-mono text-[11px] text-cyan-300 shadow-lg sm:left-0">
        AI / ML • FOCUS
      </div>
    </div>
  );
}
