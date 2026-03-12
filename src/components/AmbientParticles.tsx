import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  pulseOffset: number;
  hue: number;
}

const PARTICLE_COUNT = 35;

const AmbientParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollYRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 1 + Math.random() * 2.5,
      speedY: -0.1 - Math.random() * 0.3,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: 0.2 + Math.random() * 0.5,
      pulseOffset: Math.random() * Math.PI * 2,
      hue: 140 + Math.random() * 30,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now();
      const parallax = scrollYRef.current * 0.05;

      particles.forEach((p) => {
        p.x += p.speedX + Math.sin(time * 0.001 + p.pulseOffset) * 0.15;
        p.y += p.speedY;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        const pulse = Math.sin(time * 0.003 + p.pulseOffset) * 0.4 + 0.6;
        const drawY = p.y - parallax * (p.opacity * 0.5);

        // Glow
        const gradient = ctx.createRadialGradient(p.x, drawY, 0, p.x, drawY, p.size * 4);
        gradient.addColorStop(0, `hsla(${p.hue}, 60%, 50%, ${p.opacity * pulse * 0.4})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 60%, 50%, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `hsla(${p.hue}, 60%, 55%, ${p.opacity * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(animate);
    };

    const onScroll = () => {
      scrollYRef.current = window.scrollY;
    };

    resize();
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
      style={{ zIndex: 1 }}
    />
  );
};

export default AmbientParticles;
