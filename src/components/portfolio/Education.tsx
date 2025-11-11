import { portfolioData } from "@/data/portfolio";
import { GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <section className="px-5 md:px-20 py-12 md:py-16 animate-fade-in">
      <div className="max-w-5xl mx-auto">
        <h2 className="heading-lg mb-12 text-center">EDUCATION</h2>
        
        <div className="bg-vibrant-yellow rounded-3xl p-8 md:p-10 card-hover">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-foreground text-background p-3 rounded-2xl">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-3xl md:text-4xl font-bold mb-2">
                {portfolioData.education.degree}
              </h3>
              <p className="text-lg md:text-xl font-semibold text-foreground/80 mb-2">
                {portfolioData.education.institution}
              </p>
              <p className="text-base md:text-lg text-foreground/70">
                {portfolioData.education.duration}
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-lg mb-2">Relevant Coursework:</h4>
              <div className="flex flex-wrap gap-2">
                {portfolioData.education.coursework.map((course, idx) => (
                  <span 
                    key={idx}
                    className="bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-2">Academic Projects:</h4>
              <div className="flex flex-wrap gap-2">
                {portfolioData.education.projects.map((project, idx) => (
                  <span 
                    key={idx}
                    className="bg-foreground/10 px-4 py-2 rounded-full text-sm"
                  >
                    {project}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
