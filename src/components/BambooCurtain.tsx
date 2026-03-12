import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BambooStalk = ({
  side,
  index,
  total,
}: {
  side: "left" | "right";
  index: number;
  total: number;
}) => {
  const offset = (index / total) * 100;
  const height = 70 + Math.random() * 30;
  const width = 18 + Math.random() * 12;

  return (
    <div
      className="absolute top-0 bottom-0"
      style={{
        [side]: `${offset}%`,
        width: `${width}px`,
      }}
    >
      {/* Stalk */}
      <div
        className="absolute inset-0 rounded-sm"
        style={{
          background: `linear-gradient(180deg, 
            hsla(140, 35%, 25%, 0.95) 0%, 
            hsla(145, 40%, 20%, 0.95) 40%,
            hsla(140, 35%, 18%, 0.95) 100%)`,
          height: `${height}%`,
        }}
      >
        {/* Nodes */}
        {Array.from({ length: 4 + Math.floor(Math.random() * 3) }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full"
            style={{
              top: `${15 + i * 18}%`,
              height: "2px",
              background: "hsla(140, 30%, 15%, 0.6)",
            }}
          />
        ))}
      </div>

      {/* Leaves at top */}
      {[...Array(2 + Math.floor(Math.random() * 2))].map((_, i) => {
        const leafAngle = side === "left" ? -20 - i * 15 : 20 + i * 15;
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${5 + i * 8}%`,
              [side === "left" ? "right" : "left"]: "-8px",
              width: "30px",
              height: "6px",
              borderRadius: "50%",
              background: `hsla(${135 + i * 5}, 45%, ${30 + i * 5}%, 0.8)`,
              transformOrigin: side === "left" ? "right center" : "left center",
              transform: `rotate(${leafAngle}deg)`,
            }}
            animate={{
              rotate: [leafAngle, leafAngle + 3, leafAngle - 2, leafAngle],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
};

const BambooCurtain = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 500);
    const hideTimer = setTimeout(() => setIsVisible(false), 3500);
    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {!isOpen ? null : null}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 50 }}>
        {/* Left curtain */}
        <motion.div
          className="absolute top-0 bottom-0 left-0 w-1/2 overflow-hidden"
          initial={{ x: 0 }}
          animate={{ x: isOpen ? "-100%" : 0 }}
          transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, hsla(150, 20%, 5%, 1) 0%, hsla(145, 25%, 8%, 0.98) 70%, hsla(140, 20%, 10%, 0.9) 100%)",
            }}
          />
          {Array.from({ length: 8 }).map((_, i) => (
            <BambooStalk key={i} side="left" index={i} total={8} />
          ))}
          {/* Fog overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at right center, hsla(152, 40%, 30%, 0.15), transparent 70%)",
            }}
          />
        </motion.div>

        {/* Right curtain */}
        <motion.div
          className="absolute top-0 bottom-0 right-0 w-1/2 overflow-hidden"
          initial={{ x: 0 }}
          animate={{ x: isOpen ? "100%" : 0 }}
          transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(-90deg, hsla(150, 20%, 5%, 1) 0%, hsla(145, 25%, 8%, 0.98) 70%, hsla(140, 20%, 10%, 0.9) 100%)",
            }}
          />
          {Array.from({ length: 8 }).map((_, i) => (
            <BambooStalk key={i} side="right" index={i} total={8} />
          ))}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at left center, hsla(152, 40%, 30%, 0.15), transparent 70%)",
            }}
          />
        </motion.div>

        {/* Center glow line */}
        <motion.div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: isOpen ? 0 : 0.8 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{
            background:
              "linear-gradient(180deg, transparent, hsla(152, 60%, 42%, 0.4), transparent)",
          }}
        />
      </div>
    </AnimatePresence>
  );
};

export default BambooCurtain;
