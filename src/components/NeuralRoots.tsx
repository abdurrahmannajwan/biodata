import { useEffect, useRef } from "react";

interface RootNode {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  progress: number;
  speed: number;
  children: RootNode[];
  depth: number;
  glowPhase: number;
}

const NeuralRoots = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(0);
  const rootsRef = useRef<RootNode[]>([]);
  const initRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.body.scrollHeight;
    };

    const createBranch = (x: number, y: number, depth: number): RootNode => {
      const angle = Math.random() * Math.PI * 2;
      const len = 60 + Math.random() * 100;
      return {
        x, y,
        targetX: x + Math.cos(angle) * len,
        targetY: y + Math.sin(angle) * len,
        progress: 0,
        speed: 0.003 + Math.random() * 0.005,
        children: [],
        depth,
        glowPhase: Math.random() * Math.PI * 2,
      };
    };

    const initRoots = () => {
      if (initRef.current) return;
      initRef.current = true;
      const w = canvas.width;
      const h = canvas.height;
      rootsRef.current = [];
      for (let i = 0; i < 8; i++) {
        const root = createBranch(
          Math.random() * w,
          200 + Math.random() * (h - 400),
          0
        );
        rootsRef.current.push(root);
      }
    };

    const growRoots = (node: RootNode, scrollProgress: number) => {
      const maxProgress = Math.min(scrollProgress * 1.5, 1);
      if (node.progress < maxProgress) {
        node.progress = Math.min(node.progress + node.speed, maxProgress);
      }
      if (node.progress > 0.6 && node.children.length === 0 && node.depth < 3) {
        const branchCount = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < branchCount; i++) {
          const cx = node.x + (node.targetX - node.x) * node.progress;
          const cy = node.y + (node.targetY - node.y) * node.progress;
          node.children.push(createBranch(cx, cy, node.depth + 1));
        }
      }
      node.children.forEach(c => growRoots(c, scrollProgress));
    };

    const drawRoot = (node: RootNode, time: number) => {
      if (node.progress <= 0) return;

      const ex = node.x + (node.targetX - node.x) * node.progress;
      const ey = node.y + (node.targetY - node.y) * node.progress;
      const glow = Math.sin(time * 0.002 + node.glowPhase) * 0.5 + 0.5;
      const alpha = (0.15 + glow * 0.15) * (1 - node.depth * 0.2);
      const lineWidth = Math.max(0.5, 2 - node.depth * 0.5);

      ctx.strokeStyle = `hsla(152, 60%, 50%, ${alpha})`;
      ctx.lineWidth = lineWidth;
      ctx.shadowColor = `hsla(175, 70%, 50%, ${alpha * 0.6})`;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Node dot
      if (node.progress > 0.3) {
        const dotAlpha = alpha * 1.5;
        ctx.fillStyle = `hsla(175, 70%, 55%, ${dotAlpha})`;
        ctx.beginPath();
        ctx.arc(ex, ey, 2 + glow * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      node.children.forEach(c => drawRoot(c, time));
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now();
      const scrollProgress = Math.min(scrollRef.current / (document.body.scrollHeight - window.innerHeight), 1);

      rootsRef.current.forEach(root => {
        growRoots(root, scrollProgress);
        drawRoot(root, time);
      });

      animId = requestAnimationFrame(animate);
    };

    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };

    resize();
    initRoots();
    animate();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default NeuralRoots;
