import { useEffect, useRef, useCallback } from "react";

interface BambooSegment {
  baseX: number;
  y: number;
  height: number;
  width: number;
  offsetX: number;
  leaves: { angle: number; size: number; y: number; sway: number }[];
}

interface FallingParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  life: number;
  maxLife: number;
  size: number;
}

const InteractiveBamboo = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const stalksRef = useRef<BambooSegment[]>([]);
  const particlesRef = useRef<FallingParticle[]>([]);
  const animIdRef = useRef(0);

  const initStalks = useCallback((w: number, h: number) => {
    const stalks: BambooSegment[] = [];
    // Left side bamboo
    for (let i = 0; i < 5; i++) {
      const x = 10 + i * 18;
      stalks.push({
        baseX: x,
        y: h,
        height: h * (0.6 + Math.random() * 0.4),
        width: 8 + Math.random() * 6,
        offsetX: 0,
        leaves: Array.from({ length: 3 + Math.floor(Math.random() * 3) }, (_, li) => ({
          angle: -30 - Math.random() * 40,
          size: 15 + Math.random() * 15,
          y: 0.1 + li * 0.2 + Math.random() * 0.05,
          sway: 0,
        })),
      });
    }
    // Right side bamboo
    for (let i = 0; i < 5; i++) {
      const x = w - 10 - i * 18;
      stalks.push({
        baseX: x,
        y: h,
        height: h * (0.6 + Math.random() * 0.4),
        width: 8 + Math.random() * 6,
        offsetX: 0,
        leaves: Array.from({ length: 3 + Math.floor(Math.random() * 3) }, (_, li) => ({
          angle: 30 + Math.random() * 40,
          size: 15 + Math.random() * 15,
          y: 0.1 + li * 0.2 + Math.random() * 0.05,
          sway: 0,
        })),
      });
    }
    stalksRef.current = stalks;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStalks(canvas.width, canvas.height);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const drawLeaf = (x: number, y: number, angle: number, size: number, sway: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(((angle + sway) * Math.PI) / 180);
      ctx.fillStyle = "hsla(140, 45%, 28%, 0.7)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(size * 0.3, -size * 0.15, size * 0.7, -size * 0.1, size, 0);
      ctx.bezierCurveTo(size * 0.7, size * 0.1, size * 0.3, size * 0.15, 0, 0);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      const time = Date.now();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      stalksRef.current.forEach((stalk) => {
        const topY = stalk.y - stalk.height;
        const dx = mx - stalk.baseX;
        const dy = my - (topY + stalk.height * 0.5);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / 150);

        // Bend away from cursor
        const targetOffset = influence * -Math.sign(dx) * 25;
        stalk.offsetX += (targetOffset - stalk.offsetX) * 0.08;

        // Wind sway
        const windSway = Math.sin(time * 0.001 + stalk.baseX * 0.01) * 3;

        // Draw stalk with curve
        const bendX = stalk.baseX + stalk.offsetX + windSway;
        ctx.strokeStyle = "hsla(145, 35%, 22%, 0.8)";
        ctx.lineWidth = stalk.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(stalk.baseX, stalk.y);
        ctx.quadraticCurveTo(bendX, topY + stalk.height * 0.3, bendX, topY);
        ctx.stroke();

        // Nodes
        ctx.strokeStyle = "hsla(140, 30%, 18%, 0.5)";
        ctx.lineWidth = stalk.width + 2;
        for (let n = 0; n < 5; n++) {
          const t = 0.15 + n * 0.17;
          const nodeX = stalk.baseX + (bendX - stalk.baseX) * t;
          const nodeY = stalk.y - stalk.height * t;
          ctx.beginPath();
          ctx.moveTo(nodeX - stalk.width * 0.6, nodeY);
          ctx.lineTo(nodeX + stalk.width * 0.6, nodeY);
          ctx.stroke();
        }

        // Leaves
        stalk.leaves.forEach((leaf) => {
          const leafT = leaf.y;
          const leafX = stalk.baseX + (bendX - stalk.baseX) * leafT;
          const leafY = stalk.y - stalk.height * leafT;

          const leafDist = Math.sqrt((mx - leafX) ** 2 + (my - leafY) ** 2);
          const leafInfluence = Math.max(0, 1 - leafDist / 120);
          leaf.sway += (leafInfluence * Math.sign(leaf.angle) * 15 + Math.sin(time * 0.002 + leaf.y * 10) * 4 - leaf.sway) * 0.06;

          drawLeaf(leafX, leafY, leaf.angle, leaf.size, leaf.sway);

          // Spawn particles when cursor is close
          if (leafInfluence > 0.5 && Math.random() < 0.08) {
            particlesRef.current.push({
              x: leafX + (Math.random() - 0.5) * 10,
              y: leafY,
              vy: 0.5 + Math.random() * 1,
              vx: (Math.random() - 0.5) * 0.5,
              life: 1,
              maxLife: 40 + Math.random() * 30,
              size: 1.5 + Math.random() * 2,
            });
          }
        });
      });

      // Draw particles
      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        const alpha = 1 - p.life / p.maxLife;
        if (alpha <= 0) return false;

        ctx.fillStyle = `hsla(152, 60%, 50%, ${alpha * 0.6})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
        ctx.fill();

        // Glow
        ctx.fillStyle = `hsla(152, 60%, 50%, ${alpha * 0.2})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha * 3, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      animIdRef.current = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(animIdRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [initStalks]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    />
  );
};

export default InteractiveBamboo;
