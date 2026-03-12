import { useState } from "react";
import { motion } from "framer-motion";
import profileImg from "@/assets/profile-placeholder.png";

const leafPositions = [
  { x: -70, y: -30, size: 18, delay: 0 },
  { x: 70, y: -40, size: 14, delay: 0.5 },
  { x: -80, y: 40, size: 16, delay: 1 },
  { x: 60, y: 60, size: 12, delay: 1.5 },
  { x: -40, y: -70, size: 10, delay: 2 },
  { x: 50, y: -60, size: 15, delay: 0.8 },
  { x: -60, y: 70, size: 11, delay: 1.2 },
  { x: 80, y: 20, size: 13, delay: 0.3 },
];

const LeafSVG = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2C6.5 2 2 6.5 2 12c5-1 8-3 10-10z"
      fill="hsl(130, 50%, 50%)"
      opacity={0.7}
    />
    <path
      d="M12 2c5.5 0 10 4.5 10 10-5-1-8-3-10-10z"
      fill="hsl(152, 60%, 42%)"
      opacity={0.5}
    />
  </svg>
);

const HeroSection = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Forest gate mist layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Central light beam */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0.5 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 2.5, delay: 2 }}
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 40% 70% at 50% 50%, hsla(152, 60%, 42%, 0.06) 0%, transparent 70%)",
          }}
        />
        {/* Left mist */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 0.5, x: 0 }}
          transition={{ duration: 3, delay: 1.5 }}
          className="absolute top-0 left-0 w-1/3 h-full"
          style={{
            background: "linear-gradient(90deg, hsla(145, 30%, 15%, 0.4), transparent)",
          }}
        />
        {/* Right mist */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.5, x: 0 }}
          transition={{ duration: 3, delay: 1.5 }}
          className="absolute top-0 right-0 w-1/3 h-full"
          style={{
            background: "linear-gradient(-90deg, hsla(145, 30%, 15%, 0.4), transparent)",
          }}
        />
        {/* Bottom fog */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 2 }}
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: "linear-gradient(to top, hsla(150, 20%, 5%, 0.8), transparent)",
          }}
        />
        {/* Glowing pathway lines */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.15, 0] }}
            transition={{ duration: 4, delay: 2.5 + i * 0.5, repeat: Infinity, repeatDelay: 2 }}
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              top: `${55 + i * 10}%`,
              width: `${30 + i * 15}%`,
              height: "1px",
              background: `linear-gradient(90deg, transparent, hsla(152, 60%, 42%, 0.4), transparent)`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left - Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.5 }}
            className="relative flex-shrink-0"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {leafPositions.map((leaf, i) => (
              <motion.div
                key={i}
                className="absolute pointer-events-none"
                style={{ left: "50%", top: "50%" }}
                animate={{
                  x: [leaf.x, leaf.x + (hovered ? 15 : 8), leaf.x - (hovered ? 10 : 5), leaf.x],
                  y: [leaf.y, leaf.y - (hovered ? 15 : 8), leaf.y + (hovered ? 8 : 4), leaf.y],
                  rotate: [0, hovered ? 90 : 45, hovered ? 180 : 90, hovered ? 360 : 180],
                }}
                transition={{
                  duration: hovered ? 3 : 6,
                  repeat: Infinity,
                  delay: leaf.delay,
                  ease: "easeInOut",
                }}
              >
                <LeafSVG size={leaf.size} />
              </motion.div>
            ))}

            <motion.div
              animate={{
                y: [0, -10, 0],
                scale: hovered ? 1.05 : 1,
              }}
              transition={{
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 0.3 },
              }}
              className={`relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-emerald transition-all duration-300 ${
                hovered ? "glow-green-strong" : "glow-green"
              }`}
            >
              <img
                src={profileImg}
                alt="Abdurrahman"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right - Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.7 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="text-gradient-green">Najwan Abdurrahman</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald font-medium mb-6">
              Informatics Student | Artificial Intelligence Enthusiast
            </p>
            <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
              I am an Informatics Engineering student at STMIK Pontianak with a strong interest in
              Artificial Intelligence, Machine Learning, and data-driven technologies. I enjoy
              learning how AI can be used to solve real-world problems.
            </p>
            <div className="flex gap-4 justify-center lg:justify-start">
              <a href="#projects" className="btn-primary-nature">
                View Projects
              </a>
              <a href="#contact" className="btn-outline-nature">
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
