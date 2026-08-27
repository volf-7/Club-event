import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ScrollReveal } from "./animations/ScrollReveal";

const sponsors = [
  { name: "OPPO", role: "Title Sponsor", image: "/sponsors/oppo.png", tier: "titan" },
  { name: "Hack with India", role: "Event Partner", image: "/sponsors/hack-with-india.jpg", tier: "core" },
  { name: "Devnovate", role: "Platform Partner", image: "/sponsors/devnovate.jpg", tier: "core" },
  { name: "Clenira Health", role: "Problem Statement Partner", image: "/sponsors/clenira.jpg", tier: "core" },
  { name: "Balaji Wafers", role: "Snacking Partner", image: "/sponsors/balaji.png", tier: "support" },
  { name: "Avatar Protein", role: "Nutrition Partner", image: "/sponsors/avatar.png", tier: "support" },
  { name: "GeeksforGeeks", role: "Technology Partner", image: "/sponsors/gfg.png", tier: "support" },
];

const Sponsors = () => {
  const titans = sponsors.filter(s => s.tier === "titan");
  const cores = sponsors.filter(s => s.tier === "core");
  const supports = sponsors.filter(s => s.tier === "support");

  return (
    <section className="py-24 relative bg-[#050608] overflow-hidden">
      {/* Background Cyber Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-[#050608] to-[#050608] pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <ScrollReveal className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-primary/50" />
            <span className="font-mono text-[10px] text-primary tracking-[0.3em] uppercase glow-cyan">
              // STRATEGIC_ALLIANCES
            </span>
            <span className="w-8 h-[1px] bg-primary/50" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-black tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
            OUR SPONSORS
          </h2>
        </ScrollReveal>

        {/* TITAN TIER */}
        <div className="flex justify-center mb-16">
          {titans.map((sponsor) => (
            <ScrollReveal key={sponsor.name} className="w-full max-w-2xl">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-xl blur-lg opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
                <div className="relative bg-[#0A0C10] border border-white/10 px-8 py-12 rounded-xl flex flex-col items-center justify-center gap-6 overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
                  
                  <span className="font-mono text-[10px] text-secondary tracking-widest uppercase border border-secondary/20 bg-secondary/10 px-4 py-1.5 rounded-full mb-2">
                    {sponsor.role}
                  </span>
                  
                  {sponsor.image ? (
                    <>
                      <img
                        src={sponsor.image}
                        alt={`${sponsor.name} logo`}
                        className="h-24 md:h-32 object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                      <div className="hidden font-display text-4xl font-black text-white tracking-widest">
                        {sponsor.name}
                      </div>
                    </>
                  ) : (
                    <div className="font-display text-4xl font-black text-white tracking-widest">
                      {sponsor.name}
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CORE TIER */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {cores.map((sponsor, idx) => (
            <ScrollReveal key={sponsor.name} delay={idx * 0.1}>
              <div className="group relative bg-[#0C0E12] border border-white/5 hover:border-primary/50 transition-all duration-500 h-full p-8 flex flex-col items-center justify-center hud-card min-h-[220px]">
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 blur-[30px] rounded-full group-hover:bg-primary/20 transition-colors" />
                
                {sponsor.image ? (
                  <>
                    <img
                      src={sponsor.image}
                      alt={`${sponsor.name} logo`}
                      className="h-12 md:h-16 object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 mb-6"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden font-display text-2xl font-bold text-white/80 group-hover:text-white mb-6 text-center">
                      {sponsor.name}
                    </div>
                  </>
                ) : (
                  <div className="font-display text-2xl font-bold text-white/80 group-hover:text-white mb-6 text-center">
                    {sponsor.name}
                  </div>
                )}
                
                <div className="font-mono text-[9px] text-muted-foreground tracking-widest uppercase mt-auto group-hover:text-primary transition-colors text-center">
                  {sponsor.role}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* SUPPORT TIER */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {supports.map((sponsor, idx) => (
            <ScrollReveal key={sponsor.name} delay={idx * 0.05}>
              <div className="group relative bg-[#08090C] border border-white/5 hover:bg-[#0C0E12] transition-all duration-300 p-6 flex flex-col items-center justify-center min-h-[140px]">
                {/* Micro tech borders */}
                <span className="absolute top-0 left-0 w-1 h-1 border-t border-l border-white/20 group-hover:border-accent" />
                <span className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-white/20 group-hover:border-accent" />

                {sponsor.image ? (
                  <>
                    <img
                      src={sponsor.image}
                      alt={`${sponsor.name} logo`}
                      className="h-8 object-contain filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-90 transition-all duration-500 mb-4"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden font-display text-sm font-bold text-white/50 group-hover:text-white mb-4 text-center">
                      {sponsor.name}
                    </div>
                  </>
                ) : (
                  <div className="font-display text-sm font-bold text-white/50 group-hover:text-white mb-4 text-center">
                    {sponsor.name}
                  </div>
                )}
                
                <div className="font-mono text-[8px] text-muted-foreground/60 tracking-widest uppercase mt-auto group-hover:text-accent transition-colors text-center">
                  {sponsor.role}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* View All CTA */}
        <ScrollReveal className="flex justify-center mt-16">
          <Link 
            to="/sponsors"
            className="px-8 py-4 border border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary text-primary hover:text-white transition-all duration-300 font-display font-bold tracking-[0.2em] uppercase rounded-sm hover:shadow-[0_0_20px_rgba(157,78,221,0.3)] relative group"
          >
            <span>INITIALIZE SPONSOR MATRIX</span>
            <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary group-hover:border-white transition-colors" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary group-hover:border-white transition-colors" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Sponsors;
