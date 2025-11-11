import { portfolioData } from "@/data/portfolio";

const Summary = () => {
  return (
    <section className="px-5 md:px-20 py-12 md:py-16 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <h2 className="heading-lg mb-8 text-center">PROFESSIONAL SUMMARY</h2>
        <p className="text-lg md:text-xl leading-relaxed text-foreground/80 font-serif text-center">
          {portfolioData.summary}
        </p>
      </div>
    </section>
  );
};

export default Summary;
