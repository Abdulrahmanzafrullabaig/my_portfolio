import { portfolioData } from "@/data/portfolio";
import { Code, Cpu, Globe, Heart } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: Code,
      items: portfolioData.technicalSkills.languages,
      colorClass: "bg-vibrant-purple"
    },
    {
      title: "Frameworks",
      icon: Cpu,
      items: portfolioData.technicalSkills.frameworks,
      colorClass: "bg-vibrant-mint"
    },
    {
      title: "Libraries & Tools",
      icon: Globe,
      items: portfolioData.technicalSkills.libraries,
      colorClass: "bg-vibrant-coral"
    },
    {
      title: "Domains",
      icon: Heart,
      items: portfolioData.technicalSkills.domains,
      colorClass: "bg-vibrant-lavender"
    },
    {
      title: "Soft Skills",
      icon: Heart,
      items: portfolioData.technicalSkills.softSkills,
      colorClass: "bg-vibrant-orange"
    }
  ];

  return (
    <section className="px-5 md:px-20 py-12 md:py-16 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <h2 className="heading-lg mb-12 text-center">TECHNICAL SKILLS</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <div 
                key={idx}
                className={`${category.colorClass} rounded-3xl p-6 md:p-8 card-hover animate-fade-in`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-foreground text-background p-2 rounded-xl">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, itemIdx) => (
                    <span 
                      key={itemIdx}
                      className="bg-foreground/10 px-3 py-1.5 rounded-full text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
