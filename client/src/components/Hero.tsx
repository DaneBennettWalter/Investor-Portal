
import { motion } from "framer-motion";
import heroBg from "@/assets/images/home-sun-smiles.jpg";
import crest from "@assets/HSM_1765152025241.png";

export function Hero() {
  return (
    <section className="relative h-[78vh] min-h-[560px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax-like fix */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img 
            src={crest}
            alt="Homestead San Marcos crest" 
            className="w-20 md:w-24 h-auto mx-auto mb-6 opacity-95"
            data-testid="img-crest-hero"
          />
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-3 text-white">
            Homestead San Marcos
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mb-8">
            <span className="pro-pill px-3 py-1 text-xs md:text-sm tracking-[0.18em] uppercase text-white/85" data-testid="pill-hero-acres">73 Acres</span>
            <span className="pro-pill px-3 py-1 text-xs md:text-sm tracking-[0.18em] uppercase text-white/85" data-testid="pill-hero-homes">89 Homes</span>
            <span className="pro-pill px-3 py-1 text-xs md:text-sm tracking-[0.18em] uppercase text-white/85" data-testid="pill-hero-corridor">Austin–San Antonio Corridor</span>
          </div>

          <p className="text-base md:text-xl max-w-2xl mx-auto mb-10 text-white/85 leading-relaxed">
            A 73-acre mixed-use residential community on prairie land outside San Marcos, Texas—built for grounded living, strong neighbors, and practical stewardship.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a 
              href="#housing"
              className="inline-flex items-center justify-center bg-white text-foreground px-7 py-3 font-heading text-base tracking-[0.22em] uppercase hover:bg-white/90 transition-colors"
              data-testid="button-hero-view-properties"
            >
              View Properties
            </a>
            <a 
              href="#about"
              className="inline-flex items-center justify-center border border-white/40 text-white px-7 py-3 font-heading text-base tracking-[0.22em] uppercase hover:bg-white/10 transition-colors"
              data-testid="button-hero-discover"
            >
              Discover Homestead
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
