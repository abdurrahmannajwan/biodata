import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Mail, Github, Linkedin, Send } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const ContactSection = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-3xl">
        <ScrollReveal>
          <div
            className="glass-card p-8 cursor-pointer transition-all duration-300"
            onClick={() => setExpanded(!expanded)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-emerald" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Contact</h2>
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
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="mt-6 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a href="mailto:abdurrahman@example.com" className="flex items-center gap-3 text-muted-foreground hover:text-emerald transition-colors">
                        <Mail className="w-5 h-5" /> abdurrahmannajwan68@gmail.com
                      </a>
                      <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-emerald transition-colors">
                        <Github className="w-5 h-5" /> GitHub
                      </a>
                      <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-emerald transition-colors">
                        <Linkedin className="w-5 h-5" /> LinkedIn
                      </a>
                    </div>

                    <div className="border-t border-border pt-4 mt-4">
                      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-emerald transition-colors"
                          />
                          <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-emerald transition-colors"
                          />
                        </div>
                        <textarea
                          rows={4}
                          placeholder="Your Message"
                          className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-emerald transition-colors resize-none"
                        />
                        <button type="submit" className="btn-primary-nature inline-flex items-center gap-2">
                          <Send className="w-4 h-4" /> Send Message
                        </button>
                      </form>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;
