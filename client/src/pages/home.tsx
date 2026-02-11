
import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { Section, RopeDivider } from "@/components/Section";
import tinyHomeImg from "@/assets/images/living-garden-kids.png";
import dinnerImg from "@/assets/images/community-dinner-people.jpg";
import porchImg from "@/assets/images/belonging-hangout.jpg";
import gardenPeopleImg from "@/assets/images/community-garden-people.jpg";
import { SITE_CONTENT } from "@/lib/constants";
import { motion } from "framer-motion";
import { MapPin, Trees, Home } from "lucide-react";

export default function HomePage() {
  return (
    <Layout>
      <Hero />

      {/* About / Vision */}
      <Section id="about" bg="white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-heading text-primary tracking-[0.22em] text-sm block mb-4 uppercase" data-testid="text-vision-label">The Vision</span>
          <h2 className="text-4xl md:text-5xl mb-6 text-foreground">Built with Texas restraint.</h2>
          <div className="pro-divider mx-auto max-w-[220px] mb-10" />
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-10">
            Homestead San Marcos is a 73-acre mixed-use residential development on open prairie land outside San Marcos, Texas.
            We are building a community that honors the land—combining 14 traditional 1-acre home sites with
            75 intentionally designed tiny homes and agricultural spaces.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <FeatureIcon icon={Trees} title="73 Acres" desc="Prairie land with mesquites" />
            <FeatureIcon icon={Home} title="89 Homes" desc="Mix of traditional & tiny living" />
            <FeatureIcon icon={MapPin} title="Prime Location" desc="30 mins to Austin & San Antonio" />
          </div>
        </div>
      </Section>

      {/* Housing Options */}
      <Section id="housing" className="bg-[#0F172A] text-white" >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src={tinyHomeImg} 
              alt="Tiny Home Living" 
              className="w-full h-auto rounded-sm border border-white/10 pro-card"
              data-testid="img-housing-illustration"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl mb-8 text-white">Living at Homestead</h2>
            <div className="space-y-12">
              {SITE_CONTENT.features.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="border-l border-white/25 pl-6"
                >
                  <h3 className="text-2xl text-white mb-2">{feature.title}</h3>
                  <p className="text-white/70 font-sans text-base md:text-lg">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Community / Culture */}
      <Section id="community" bg="white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-heading text-primary tracking-[0.22em] text-sm block mb-4 uppercase" data-testid="text-community-label">Community & Culture</span>
            <h2 className="text-4xl md:text-5xl mb-6 text-foreground">Community, not a clubhouse.</h2>
            <div className="pro-divider mx-auto max-w-[220px]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-primary/15 pro-card overflow-hidden">
              <img src={dinnerImg} alt="Neighbors sharing a meal" className="w-full h-52 object-cover" data-testid="img-community-dinner" />
              <div className="p-6">
                <h3 className="text-xl mb-2">Gatherings</h3>
                <p className="text-muted-foreground font-sans">Simple dinners, porch conversations, and a place where neighbors actually know each other.</p>
              </div>
            </div>

            <div className="bg-white border border-primary/15 pro-card overflow-hidden">
              <img src={gardenPeopleImg} alt="Community gardening" className="w-full h-52 object-cover" data-testid="img-community-garden" />
              <div className="p-6">
                <h3 className="text-xl mb-2">Stewardship</h3>
                <p className="text-muted-foreground font-sans">Gardens, shared projects, and practical stewardship that keeps the place grounded.</p>
              </div>
            </div>

            <div className="bg-white border border-primary/15 pro-card overflow-hidden">
              <img src={porchImg} alt="Family on a front porch" className="w-full h-52 object-cover" data-testid="img-community-porch" />
              <div className="p-6">
                <h3 className="text-xl mb-2">Belonging</h3>
                <p className="text-muted-foreground font-sans">Space for families, neighbors, and everyday life—quiet, safe, and real.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Location / Land */}
      <Section id="location" bg="cream">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">The Land</h2>
          <p className="font-heading text-primary tracking-widest text-xl">17349 FM 3353, San Marcos, TX</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-8 border border-primary/20 pro-card">
            <h3 className="text-2xl mb-6 text-foreground">Infrastructure</h3>
            <div className="pro-divider mb-6" />
            <ul className="space-y-4 font-sans text-muted-foreground">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> Crystal Clear SUD water service
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> Individual septic systems
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> Electric service installed
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> Fiber internet available
              </li>
            </ul>
          </div>
          <div className="bg-white p-8 border border-primary/20 pro-card">
            <h3 className="text-2xl mb-6 text-foreground">Connectivity</h3>
            <div className="pro-divider mb-6" />
            <ul className="space-y-4 font-sans text-muted-foreground">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> 10 mins to San Marcos
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> 30 mins to Austin
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> 45 mins to San Antonio
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-accent rounded-full"/> Near Texas State University
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="bg-foreground text-background text-center py-32">
        <h2 className="text-4xl md:text-5xl mb-8 text-[#E8D5C4]">Put Down Roots</h2>
        <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12">
          Interested in a home site, tiny home, or RV pad? Contact our team to schedule a tour of the property.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <a 
            href={`mailto:${SITE_CONTENT.email}`}
            className="bg-[#D97941] text-white px-8 py-4 font-heading text-xl tracking-widest hover:bg-[#C47F5C] transition-colors"
          >
            Email Us
          </a>
          <a 
            href={`tel:${SITE_CONTENT.phone}`}
            className="border-2 border-[#E8D5C4] text-[#E8D5C4] px-8 py-4 font-heading text-xl tracking-widest hover:bg-[#E8D5C4] hover:text-foreground transition-colors"
          >
            {SITE_CONTENT.phone}
          </a>
        </div>
      </Section>
    </Layout>
  );
}

function FeatureIcon({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="flex flex-col items-center p-6 border border-primary/10 bg-white/50">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
        <Icon size={32} strokeWidth={1.5} />
      </div>
      <h3 className="font-heading text-2xl mb-2">{title}</h3>
      <p className="text-muted-foreground font-sans">{desc}</p>
    </div>
  );
}
