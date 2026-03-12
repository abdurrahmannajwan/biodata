import { useEffect, useRef, useCallback } from "react";

interface Leaf {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  speedX: number;
  speedY: number;
  opacity: number;
  blur: number;
  hue: number;
  swayOffset: number;
  swaySpeed: number;
  glowIntensity: number;
  dissolving: boolean;
  dissolveTime: number;
  particles: DissolveParticle[];
}

interface DissolveParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
  connections: number[];
}

const LEAF_COUNT = 25;
const DISSOLVE_DURATION = 60;

const FallingLeaves = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leavesRef = useRef<Leaf[]>([]);
  const scrollDeltaRef = useRef(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animIdRef = useRef(0);

  const createLeaf = useCallback((w: number, h: number, startTop = false): Leaf => {
    const depth = Math.random();
    return {
      x: Math.random() * w,
      y: startTop ? -20 - Math.random() * 100 : Math.random() * h,
      size: 8 + depth * 14,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: 0.3 + depth * 0.5,
      opacity: 0.15 + depth * 0.45,
      blur: (1 - depth) * 2,
      hue: 130 + Math.random() * 30,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.005 + Math.random() * 0.01,
      glowIntensity: 0.1 + Math.random() * 0.3,
      dissolving: false,
      dissolveTime: 0,
      particles: [],
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      leavesRef.current = Array.from({ length: LEAF_COUNT }, () =>
        createLeaf(canvas.width, canvas.height)
      );
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const drawLeaf = (leaf: Leaf, time: number) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);
      ctx.globalAlpha = leaf.opacity;

      if (leaf.blur > 0.5) {
        ctx.filter = `blur(${leaf.blur}px)`;
      }

      const glowPulse = Math.sin(time * 0.002 + leaf.swayOffset) * 0.5 + 0.5;
      ctx.shadowColor = `hsla(${leaf.hue}, 60%, 50%, ${leaf.glowIntensity * glowPulse})`;
      ctx.shadowBlur = 6 + glowPulse * 6;

      const s = leaf.size;
      ctx.fillStyle = `hsla(${leaf.hue}, 50%, 45%, 0.85)`;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.5, -s * 0.6, s * 0.4, s * 0.3, 0, s);
      ctx.bezierCurveTo(-s * 0.4, s * 0.3, -s * 0.5, -s * 0.6, 0, -s);
      ctx.fill();

      ctx.strokeStyle = `hsla(${leaf.hue}, 40%, 35%, 0.4)`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.8);
      ctx.lineTo(0, s * 0.7);
      ctx.stroke();

      ctx.restore();
      ctx.filter = "none";
    };

    const spawnDissolveParticles = (leaf: Leaf): DissolveParticle[] => {
      const count = 12 + Math.floor(Math.random() * 8);
      return Array.from({ length: count }, () => ({
        x: leaf.x + (Math.random() - 0.5) * leaf.size,
        y: leaf.y + (Math.random() - 0.5) * leaf.size,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: 0,
        maxLife: 40 + Math.random() * 40,
        size: 1.5 + Math.random() * 2.5,
        hue: 140 + Math.random() * 35,
        connections: [],
      }));
    };

    const drawDissolveParticles = (particles: DissolveParticle[]) => {
      // Draw neural connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 50) {
            const alphaI = 1 - particles[i].life / particles[i].maxLife;
            const alphaJ = 1 - particles[j].life / particles[j].maxLife;
            const alpha = Math.min(alphaI, alphaJ) * (1 - dist / 50) * 0.5;
            ctx.strokeStyle = `hsla(152, 70%, 55%, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        const alpha = 1 - p.life / p.maxLife;
        if (alpha <= 0) return;

        // Glow
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        grad.addColorStop(0, `hsla(${p.hue}, 70%, 60%, ${alpha * 0.5})`);
        grad.addColorStop(1, `hsla(${p.hue}, 70%, 60%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const animate = () => {
      const time = Date.now();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const scrollEffect = scrollDeltaRef.current * 0.3;
      scrollDeltaRef.current *= 0.92;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      leavesRef.current.forEach((leaf, i) => {
        if (leaf.dissolving) {
          leaf.dissolveTime++;
          // Update particles
          leaf.particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.98;
            p.vy *= 0.98;
            p.life++;
          });
          leaf.particles = leaf.particles.filter((p) => p.life < p.maxLife);
          drawDissolveParticles(leaf.particles);

          if (leaf.particles.length === 0) {
            leavesRef.current[i] = createLeaf(canvas.width, canvas.height, true);
          }
          return;
        }

        const sway = Math.sin(time * leaf.swaySpeed + leaf.swayOffset) * 1.5;
        leaf.x += leaf.speedX + sway * 0.3;
        leaf.y += leaf.speedY - scrollEffect * (leaf.opacity * 0.5);
        leaf.rotation += leaf.rotationSpeed;

        // Check mouse proximity for dissolve
        const dx = mx - leaf.x;
        const dy = my - leaf.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 35 && leaf.opacity > 0.3) {
          leaf.dissolving = true;
          leaf.particles = spawnDissolveParticles(leaf);
          return;
        }

        if (leaf.y > canvas.height + 30) {
          leavesRef.current[i] = createLeaf(canvas.width, canvas.height, true);
        }
        if (leaf.x < -30) leaf.x = canvas.width + 30;
        if (leaf.x > canvas.width + 30) leaf.x = -30;

        drawLeaf(leaf, time);
      });

      animIdRef.current = requestAnimationFrame(animate);
    };

    const onScroll = () => {
      scrollDeltaRef.current += 2;
    };

    init();
    animate();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(animIdRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [createLeaf]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

export default FallingLeaves;
