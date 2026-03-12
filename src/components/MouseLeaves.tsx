import { useEffect, useRef } from "react";

interface FloatingLeaf {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  hue: number;
  opacity: number;
}

const LEAF_COUNT = 20;

const MouseLeaves = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const prevMouseRef = useRef({ x: -1000, y: -1000 });
  const mouseSpeedRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const leaves: FloatingLeaf[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      for (let i = 0; i < LEAF_COUNT; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        leaves.push({
          x, y, homeX: x, homeY: y,
          vx: 0, vy: 0,
          size: 5 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
          hue: 130 + Math.random() * 30,
          opacity: 0.2 + Math.random() * 0.4,
        });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      prevMouseRef.current = { ...mouseRef.current };
      mouseRef.current = { x: e.clientX, y: e.clientY };
      const dx = mouseRef.current.x - prevMouseRef.current.x;
      const dy = mouseRef.current.y - prevMouseRef.current.y;
      mouseSpeedRef.current = Math.sqrt(dx * dx + dy * dy);
    };

    const drawLeaf = (leaf: FloatingLeaf) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);
      ctx.globalAlpha = leaf.opacity;
      
      const s = leaf.size;
      ctx.fillStyle = `hsla(${leaf.hue}, 45%, 45%, 0.7)`;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.5, -s * 0.5, s * 0.4, s * 0.3, 0, s);
      ctx.bezierCurveTo(-s * 0.4, s * 0.3, -s * 0.5, -s * 0.5, 0, -s);
      ctx.fill();
      
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const speed = mouseSpeedRef.current;
      mouseSpeedRef.current *= 0.95;

      leaves.forEach(leaf => {
        const dx = mx - leaf.x;
        const dy = my - leaf.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 200) {
          // Attract gently toward cursor
          const force = (200 - dist) / 200;
          if (speed > 8) {
            // Scatter when mouse moves fast
            leaf.vx -= (dx / dist) * force * 2;
            leaf.vy -= (dy / dist) * force * 2;
          } else {
            // Drift toward cursor
            leaf.vx += (dx / dist) * force * 0.3;
            leaf.vy += (dy / dist) * force * 0.3;
          }
        }

        // Return home
        const hx = leaf.homeX - leaf.x;
        const hy = leaf.homeY - leaf.y;
        leaf.vx += hx * 0.002;
        leaf.vy += hy * 0.002;

        // Damping
        leaf.vx *= 0.96;
        leaf.vy *= 0.96;

        leaf.x += leaf.vx;
        leaf.y += leaf.vy;
        leaf.rotation += leaf.rotSpeed + leaf.vx * 0.02;

        drawLeaf(leaf);
      });

      animId = requestAnimationFrame(animate);
    };

    init();
    animate();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
};

export default MouseLeaves;
