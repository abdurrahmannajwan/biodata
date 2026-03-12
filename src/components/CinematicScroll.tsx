import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CinematicScroll = () => {
  const { scrollY } = useScroll();
  const [active, setActive] = useState(true);

  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.3]);
  const mistOpacity = useTransform(scrollY, [0, 400], [0.6, 0]);
  const beam0 = useTransform(scrollY, [0, 300], [0.3, 0]);
  const beam1 = useTransform(scrollY, [0, 400], [0.3, 0]);
  const beam2 = useTransform(scrollY, [0, 500], [0.3, 0]);
  const beam3 = useTransform(scrollY, [0, 600], [0.3, 0]);
  const beam4 = useTransform(scrollY, [0, 700], [0.3, 0]);
  const beams = [beam0, beam1, beam2, beam3, beam4];

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => {
      if (v > 800) setActive(false);
    });
    return unsub;
  }, [scrollY]);

  if (!active) return null;

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 3, opacity }}
    >
      <motion.div className="absolute inset-0" style={{ scale }}>
        <div
          className="absolute left-0 top-0 h-full w-1/4"
          style={{ background: "linear-gradient(90deg, hsla(145, 30%, 6%, 0.8) 0%, transparent 100%)" }}
        />
        <div
          className="absolute right-0 top-0 h-full w-1/4"
          style={{ background: "linear-gradient(-90deg, hsla(145, 30%, 6%, 0.8) 0%, transparent 100%)" }}
        />
      </motion.div>

      <motion.div className="absolute inset-0" style={{ opacity: mistOpacity }}>
        <div
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, hsla(152, 40%, 20%, 0.4), transparent)" }}
        />
        <div
          className="absolute top-1/3 left-0 right-0 h-1/3"
          style={{ background: "radial-gradient(ellipse 60% 30% at 50% 50%, hsla(152, 60%, 42%, 0.06), transparent)" }}
        />
      </motion.div>

      {beams.map((beamOpacity, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${15 + i * 18}%`,
            top: 0,
            width: "2px",
            height: "100%",
            background: "linear-gradient(to bottom, transparent, hsla(152, 60%, 50%, 0.08), transparent)",
            opacity: beamOpacity,
          }}
        />
      ))}
    </motion.div>
  );
};

export default CinematicScroll;
