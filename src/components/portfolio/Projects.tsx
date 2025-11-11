import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const Projects = () => {
  return (
    <section className="px-5 md:px-20 py-12 md:py-16 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <h2 className="heading-lg mb-12 text-center">PROJECT EXPERIENCE</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project, idx) => (
            <div 
              key={project.id}
              className={cn(
                "rounded-3xl p-6 md:p-8 card-hover flex flex-col animate-fade-in",
                project.colorClass
              )}
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
                {project.title}
              </h3>
              <p className="text-sm font-semibold mb-4 text-foreground/70">
                {project.tech}
              </p>
              <ul className="space-y-3 flex-1 font-serif text-sm md:text-base leading-relaxed">
                {project.points.map((point, pointIdx) => (
                  <li key={pointIdx} className="flex gap-2">
                    <span className="text-foreground/50">•</span>
                    <span className="text-foreground/80">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
