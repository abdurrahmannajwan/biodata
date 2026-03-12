import { ExternalLink } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";
import kmeansImg from "@/assets/project-kmeans.jpg";
import salesImg from "@/assets/project-sales.jpg";
import aiDataImg from "@/assets/project-ai-data.jpg";

const projects = [
  {
    title: "K-Means Clustering for Product Strategy",
    desc: "Applying K-Means clustering algorithm to analyze customer segments and optimize product strategy decisions.",
    img: kmeansImg,
  },
  {
    title: "Sales Analysis Website",
    desc: "Interactive web dashboard for analyzing sales data with charts, filters, and trend visualization.",
    img: salesImg,
  },
  {
    title: "AI Data Processing Project",
    desc: "End-to-end data processing pipeline using AI for automated data cleaning, transformation, and insight extraction.",
    img: aiDataImg,
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 relative z-10">
    <div className="container mx-auto px-6">
      <ScrollReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          <span className="text-gradient-green">Projects</span>
        </h2>
      </ScrollReveal>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {projects.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 0.1}>
            <TiltCard className="h-full">
              <div className="glass-card overflow-hidden h-full flex flex-col group">
                <div className="h-48 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{p.desc}</p>
                  <button className="btn-outline-nature text-sm py-2 px-4 inline-flex items-center gap-2 w-fit">
                    <ExternalLink className="w-4 h-4" /> View Project
                  </button>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
