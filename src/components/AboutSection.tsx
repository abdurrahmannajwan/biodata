import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, User } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const AboutSection = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-3xl">
        <ScrollReveal>
          <div
            className="glass-card p-8 cursor-pointer transition-all duration-300"
            onClick={() => setExpanded(!expanded)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-emerald" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">About Me</h2>
              </div>
              <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronDown className="w-6 h-6 text-muted-foreground" />
              </motion.div>
            </div>
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="mt-6 text-muted-foreground leading-relaxed">
                    I am an Informatics Engineering student at STMIK Pontianak specializing in
                    Artificial Intelligence. I am interested in machine learning, data processing,
                    and intelligent systems that can help solve real-world problems. I also enjoy
                    nature and believe technology can be used to support a better future for people
                    and the environment.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default AboutSection;
