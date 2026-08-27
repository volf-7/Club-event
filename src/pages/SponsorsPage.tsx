import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ExternalLink } from "lucide-react";

const sponsors = [
  { name: "OPPO", role: "Title Sponsor", image: "/sponsors/oppo.png", tier: "titan", url: "https://oppo.com" },
  { name: "Hack with India", role: "Event Partner", image: "/sponsors/hack-with-india.jpg", tier: "core", url: "https://github.com/volf-7/Club-event" },
  { name: "Devnovate", role: "Platform Partner", image: "/sponsors/devnovate.jpg", tier: "core", url: "https://devnovate.com" },
  { name: "Clenira Health", role: "Problem Statement Partner", image: "/sponsors/clenira.jpg", tier: "core", url: "https://clenira.com" },
  { name: "Balaji Wafers", role: "Snacking Partner", image: "/sponsors/balaji.png", tier: "support", url: "https://balajiwafers.com" },
  { name: "Avatar Protein", role: "Nutrition Partner", image: "/sponsors/avatar.png", tier: "support", url: "https://avatarprotein.com" },
  { name: "GeeksforGeeks", role: "Technology Partner", image: "/sponsors/gfg.png", tier: "support", url: "https://geeksforgeeks.org" },
];

const SponsorsPage = () => {
  const titans = sponsors.filter(s => s.tier === "titan");
  const cores = sponsors.filter(s => s.tier === "core");
  const supports = sponsors.filter(s => s.tier === "support");

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden border-b border-white/5 bg-[#050608]">
        <div className="absolute inset-0 dot-grid pointer-events-none opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div 
            className="inline-flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-8 h-[1px] bg-primary/50" />
            <span className="font-mono text-[10px] text-primary tracking-[0.3em] uppercase glow-cyan">
              // PARTNERSHIP_CORE
            </span>
            <span className="w-8 h-[1px] bg-primary/50" />
          </motion.div>
          
          <motion.h1 
            className="font-display text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.9] mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/20"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            ALLIANCES
          </motion.h1>

          <motion.p 
            className="max-w-2xl mx-auto font-sans text-muted-foreground text-sm md:text-base leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            The visionaries and industry titans powering the next generation of technological evolution. Without these core nodes, the system would remain offline.
          </motion.p>
        </div>
      </section>

      <section className="py-24 relative bg-[#0C0E12]">
        <div className="container mx-auto px-4 md:px-8">
          
          {/* TITAN SPONSOR */}
          <div className="mb-32">
            <ScrollReveal>
              <div className="flex flex-col items-center mb-12">
                <span className="text-secondary font-mono text-[10px] tracking-[0.3em] uppercase mb-2">// LEVEL_01</span>
                <h2 className="text-3xl font-display font-black uppercase tracking-widest text-white/90">TITAN SPONSOR</h2>
              </div>
            </ScrollReveal>

            {titans.map((sponsor) => (
              <ScrollReveal key={sponsor.name} className="max-w-4xl mx-auto">
                <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className="block relative group cursor-pointer">
                  {/* Glowing aura */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl blur-xl opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-300" />
                  
                  <div className="relative bg-[#050608] border border-white/10 p-12 md:p-24 rounded-2xl flex flex-col items-center justify-center overflow-hidden">
                    {/* Animated grid background inside card */}
                    <div className="absolute inset-0 dot-grid opacity-10 group-hover:opacity-30 transition-opacity" />
                    
                    <img 
                      src={sponsor.image} 
                      alt={sponsor.name}
                      className="h-32 md:h-48 object-contain filter drop-shadow-[0_0_25px_rgba(255,255,255,0.4)] group-hover:scale-110 transition-transform duration-700 relative z-10"
                    />
                    
                    <div className="absolute top-4 right-4 text-white/20 group-hover:text-primary transition-colors">
                      <ExternalLink size={24} />
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

          {/* CORE PARTNERS */}
          <div className="mb-32">
            <ScrollReveal>
              <div className="flex flex-col items-center mb-12">
                <span className="text-primary font-mono text-[10px] tracking-[0.3em] uppercase mb-2">// LEVEL_02</span>
                <h2 className="text-2xl font-display font-black uppercase tracking-widest text-white/80">CORE PARTNERS</h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {cores.map((sponsor, idx) => (
                <ScrollReveal key={sponsor.name} delay={idx * 0.1}>
                  <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className="block group h-full">
                    <div className="relative bg-[#050608] border border-white/5 hover:border-primary/50 transition-all duration-500 h-full p-10 flex flex-col items-center justify-center hud-card overflow-hidden">
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <img 
                        src={sponsor.image} 
                        alt={sponsor.name}
                        className="h-20 md:h-24 object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 mb-8 relative z-10"
                      />
                      
                      <div className="text-center relative z-10">
                        <h3 className="font-display text-2xl font-bold text-white/90 mb-2">{sponsor.name}</h3>
                        <p className="font-mono text-[9px] text-primary tracking-widest uppercase">{sponsor.role}</p>
                      </div>

                      <div className="absolute top-4 right-4 text-white/10 group-hover:text-primary transition-colors z-10">
                        <ExternalLink size={16} />
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* SUPPORT PARTNERS */}
          <div>
            <ScrollReveal>
              <div className="flex flex-col items-center mb-12">
                <span className="text-accent font-mono text-[10px] tracking-[0.3em] uppercase mb-2">// LEVEL_03</span>
                <h2 className="text-xl font-display font-black uppercase tracking-widest text-white/70">SUPPORT PARTNERS</h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {supports.map((sponsor, idx) => (
                <ScrollReveal key={sponsor.name} delay={idx * 0.05}>
                  <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className="block group">
                    <div className="relative bg-[#08090C] border border-white/5 hover:bg-[#0A0C10] hover:border-accent/40 transition-all duration-300 p-8 flex flex-col items-center justify-center">
                      <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t-2 border-l-2 border-white/10 group-hover:border-accent transition-colors" />
                      <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b-2 border-r-2 border-white/10 group-hover:border-accent transition-colors" />
                      
                      <img 
                        src={sponsor.image} 
                        alt={sponsor.name}
                        className="h-12 object-contain filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 mb-6"
                      />
                      
                      <div className="text-center">
                        <h3 className="font-display text-base font-bold text-white/60 group-hover:text-white transition-colors mb-1">{sponsor.name}</h3>
                        <p className="font-mono text-[8px] text-muted-foreground/60 group-hover:text-accent tracking-widest uppercase transition-colors">{sponsor.role}</p>
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>

        </div>
      </section>
    </Layout>
  );
};

export default SponsorsPage;
