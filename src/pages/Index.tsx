import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/portfolio/Hero";
import Summary from "@/components/portfolio/Summary";
import Education from "@/components/portfolio/Education";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Languages from "@/components/portfolio/Languages";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <Hero />
        <Summary />
        <Education />
        <Skills />
        <Projects />
        <Languages />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
