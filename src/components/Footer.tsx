import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const contactLinks = [
    { 
      label: "EMAIL", 
      href: "mailto:abdulrahmanzafrullabaig@gmail.com",
      icon: Mail
    },
    { 
      label: "GITHUB", 
      href: "https://github.com/Abdulrahmanzafrullabaig",
      icon: Github
    },
    { 
      label: "LINKEDIN", 
      href: "https://www.linkedin.com/in/abdul-rahman-zafrulla-baig/",
      icon: Linkedin
    },
  ];

  return (
    <footer className="bg-accent-red text-foreground">
      <div className="px-5 md:px-20 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-12 lg:gap-x-16 items-start">
          {/* Logo Section */}
          <div className="md:col-span-1">
            <div className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
              ARZB
            </div>
          </div>

          {/* Connect */}
          <div className="md:col-span-1">
            <h3 className="footer-header">CONNECT</h3>
            <nav className="flex flex-wrap gap-4 md:gap-6">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a 
                    key={link.label} 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link flex items-center gap-2"
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-foreground/20">
          <p className="text-sm text-center md:text-left">
            All rights reserved to Abdul Rahman Zafrulla Baig © 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
