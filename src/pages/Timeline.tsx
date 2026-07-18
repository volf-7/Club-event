import { useRef } from "react";
import { Calendar, Users, Trophy, Sparkles, Flag } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const Timeline = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 50%"],
  });

  // Smooth scroll transformation for laser progress line
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const phases = [
    {
      title: "Registration Opens",
      date: "March 1, 2026",
      timestamp: "T+00D:00H:00M",
      description: "Early bird registration begins. Secure your node key in the secure Alphasia directory database.",
      icon: Users,
      code: "PHASE_01_GEN",
    },
    {
      title: "Workshop Series",
      date: "March 15-20, 2026",
      timestamp: "T+14D:12H:00M",
      description: "Pre-event training modules. In-depth workshops on AI pipelines, ML architectures, and core algorithms.",
      icon: Calendar,
      code: "PHASE_02_TRAIN",
    },
    {
      title: "Core Competitions",
      date: "March 25-27, 2026",
      timestamp: "T+24D:08H:00M",
      description: "Main event execution. 48 hours of uninterrupted compilation, robotics deployments, and active hacking.",
      icon: Trophy,
      code: "PHASE_03_RUN",
    },
    {
      title: "Grand Finals",
      date: "March 28, 2026",
      timestamp: "T+27D:18H:00M",
      description: "Top-tier finalists defend their architectures. Evaluation models run live parameters against submission nodes.",
      icon: Sparkles,
      code: "PHASE_04_DEFEND",
    },
    {
      title: "Closing Ceremony",
      date: "March 29, 2026",
      timestamp: "T+28D:10H:00M",
      description: "Datadumps complete. Distribution of hardware kits, awards, micro-grants, and final telemetry certificates.",
      icon: Flag,
      code: "PHASE_05_DUMP",
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden pt-28 pb-12">
        <div className="absolute inset-0 dot-grid pointer-events-none opacity-15" />
        <div className="absolute top-[25%] left-16 bottom-[15%] w-[1px] bg-white/[0.02] hidden md:block" />

        <div className="container mx-auto px-4 md:px-8 text-left relative z-10">
          <div className="max-w-3xl space-y-6">
            <motion.span 
              className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[9px] font-mono tracking-[0.25em] uppercase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              // LOG_SEQUENCES: SYSTEM_TIMELINE
            </motion.span>
            <motion.h1 
              className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              EVENT <span className="text-primary">TIMELINE</span>
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-sm max-w-xl leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Temporal sequencing parameters for the Alphasia nexus convergence. Keep your local compilers synchronized.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 relative select-text">
        <div className="container mx-auto px-4 md:px-8">
          <div ref={containerRef} className="max-w-4xl mx-auto relative pl-8 md:pl-0">
            
            {/* Background Structural Guide Line */}
            <div className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 md:-translate-x-1/2" />

            {/* Scroll-Linked Laser Active Line */}
            <motion.div 
              className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2"
              style={{ scaleY, transformOrigin: "top" }}
            />

            {/* Timeline Sequence Items */}
            <div className="space-y-16">
              {phases.map((phase, index) => (
                <ScrollReveal
                  key={phase.title}
                  delay={index * 0.08}
                  direction={index % 2 === 0 ? "left" : "right"}
                  className={`relative flex flex-col md:flex-row items-start gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Blinking tracker node aligned to track line */}
                  <div className="absolute left-[-21px] md:left-1/2 w-2 h-2 border border-primary bg-[#050608] md:-translate-x-1/2 flex items-center justify-center z-10 top-6">
                    <span className="w-1 h-1 bg-primary" />
                  </div>

                  {/* Staggered asymmetric layout details */}
                  <div
                    className={`w-full md:w-[calc(50%-24px)] ${
                      index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                    }`}
                  >
                    <div className="border border-white/5 bg-[#0C0E12] p-6 relative group hover:border-primary/20 transition-all duration-350">
                      {/* Corner markers */}
                      <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-primary/20 group-hover:bg-primary transition-colors" />

                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 bg-primary/5 border border-primary/10 flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform duration-350">
                          <phase.icon className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[8px] text-primary/75 tracking-wider font-bold block">
                              {phase.timestamp}
                            </span>
                            <span className="font-mono text-[8px] text-muted-foreground/30 font-bold">
                              [{phase.code}]
                            </span>
                          </div>
                          
                          <h3 className="font-display text-md font-bold text-foreground leading-snug uppercase mt-0.5">
                            {phase.title}
                          </h3>
                          <p className="text-secondary font-mono text-[9px] uppercase tracking-widest mt-0.5">
                            {phase.date}
                          </p>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-xs leading-relaxed font-sans">
                        {phase.description}
                      </p>
                    </div>
                  </div>

                  {/* Horizontal visual balancing space */}
                  <div className="hidden md:block md:w-[calc(50%-24px)]" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Critical System Dates Summary */}
      <section className="py-24 border-t border-white/5 bg-[#0C0E12]/20">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="font-mono text-[9px] text-primary tracking-widest uppercase block">// SYSTEM_CRITICALS</span>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
              IMPORTANT DEADLINES
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-6 border border-white/5 bg-[#0C0E12] relative group hover:border-primary/20 transition-all duration-300">
              <span className="font-mono text-[8px] text-muted-foreground/35 block mb-2">[SECTOR_01_OPEN]</span>
              <div className="text-primary font-display text-3xl font-black mb-1">MARCH 01</div>
              <p className="text-muted-foreground text-[10px] font-mono uppercase tracking-widest leading-none">// GATEWAY OPEN</p>
            </div>
            
            <div className="p-6 border border-white/5 bg-[#0C0E12] relative group hover:border-secondary/20 transition-all duration-300">
              <span className="font-mono text-[8px] text-muted-foreground/35 block mb-2">[SECTOR_02_CLOSE]</span>
              <div className="text-secondary font-display text-3xl font-black mb-1">MARCH 15</div>
              <p className="text-muted-foreground text-[10px] font-mono uppercase tracking-widest leading-none">// SYSTEM LOCKDOWN</p>
            </div>

            <div className="p-6 border border-white/5 bg-[#0C0E12] relative group hover:border-accent/20 transition-all duration-300">
              <span className="font-mono text-[8px] text-muted-foreground/35 block mb-2">[SECTOR_03_RUN]</span>
              <div className="text-accent font-display text-3xl font-black mb-1">MARCH 25-29</div>
              <p className="text-muted-foreground text-[10px] font-mono uppercase tracking-widest leading-none">// CORE EXECUTION</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Timeline;
