import { portfolioData } from "@/data/portfolio";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-5 md:px-20 py-12 md:py-20">
      <div className="max-w-6xl w-full">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-[120px] font-extrabold uppercase text-center mb-6 leading-[0.72] tracking-[-2px] max-[700px]:tracking-[-1px] animate-scale-in">
            {portfolioData.name}
          </h1>
          
          <div className="text-center space-y-3 mb-10">
            <p className="text-2xl md:text-4xl font-bold text-foreground/90">
              {portfolioData.title}
            </p>
            <p className="text-lg md:text-xl text-foreground/70 font-serif">
              {portfolioData.subtitle}
            </p>
          </div>
          
          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base mb-8">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{portfolioData.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href={`tel:${portfolioData.phone}`} className="hover:text-primary transition-colors">
                {portfolioData.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href={`mailto:${portfolioData.email}`} className="hover:text-primary transition-colors break-all">
                {portfolioData.email}
              </a>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <a 
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-filled flex items-center gap-2 hover-scale"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <a 
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-transparent flex items-center gap-2 hover-scale"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
