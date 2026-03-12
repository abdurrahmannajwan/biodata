import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Code, Database, BarChart3, Globe, Bot } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

const skills = [
  { icon: Code, name: "Python", desc: "Proficient in Python for data science, machine learning, and scripting tasks." },
  { icon: Brain, name: "Artificial Intelligence", desc: "Building intelligent systems and understanding AI architectures and algorithms." },
  { icon: Bot, name: "Machine Learning", desc: "Experience with supervised and unsupervised learning, model training and evaluation." },
  { icon: BarChart3, name: "Data Analysis", desc: "Extracting insights from data using statistical methods and visualization tools." },
  { icon: Globe, name: "Web Development", desc: "Creating modern web applications with responsive design and clean architecture." },
  { icon: Database, name: "Database", desc: "Designing and managing relational databases, writing efficient queries." },
];

const SkillsSection = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="text-gradient-green">Skills</span>
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <ScrollReveal key={skill.name} delay={i * 0.08}>
              <TiltCard>
                <div
                  className="glass-card p-6 cursor-pointer transition-all duration-300 h-full"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center">
                      <skill.icon className="w-6 h-6 text-emerald" />
                    </div>
                    <h3 className="font-semibold text-foreground text-sm">{skill.name}</h3>
                  </div>
                  <AnimatePresence>
                    {expanded === i && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-xs text-muted-foreground mt-3 overflow-hidden text-center"
                      >
                        {skill.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
