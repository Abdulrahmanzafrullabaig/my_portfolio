import { portfolioData } from "@/data/portfolio";
import { Globe2 } from "lucide-react";

const Languages = () => {
  return (
    <section className="px-5 md:px-20 py-12 md:py-16 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <h2 className="heading-lg mb-12 text-center">LANGUAGES</h2>
        
        <div className="bg-vibrant-magenta rounded-3xl p-8 md:p-10 card-hover">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-foreground text-background p-3 rounded-2xl">
              <Globe2 className="w-8 h-8" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {portfolioData.languages.map((lang, idx) => (
              <div 
                key={idx}
                className="bg-foreground/10 rounded-2xl p-4 text-center hover:bg-foreground/20 transition-all duration-300 hover-scale"
              >
                <p className="font-bold text-lg mb-1">{lang.name}</p>
                <p className="text-sm text-foreground/70">{lang.proficiency}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Languages;
