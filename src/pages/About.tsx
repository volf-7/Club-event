import { Brain, Sparkles, Users, Target, Shield, HelpCircle, Layers } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const About = () => {
  const pillars = [
    {
      title: "Intelligence",
      description: "Harnessing the power of AI and human cognition to solve tomorrow's challenges.",
      icon: Brain,
      code: "PIL-INT-01",
      border: "border-primary/20",
      accent: "text-primary bg-primary/5",
    },
    {
      title: "Creativity",
      description: "Where innovation meets imagination to create unprecedented, non-standard solutions.",
      icon: Sparkles,
      code: "PIL-CRE-02",
      border: "border-secondary/20",
      accent: "text-secondary bg-secondary/5",
    },
    {
      title: "Evolution",
      description: "Continuously pushing algorithmic boundaries and redefining active developer potentials.",
      icon: Layers,
      code: "PIL-EVO-03",
      border: "border-accent/20",
      accent: "text-accent bg-accent/5",
    },
    {
      title: "Community",
      description: "Building a secure network of computational engineers, builders, and dreamers.",
      icon: Users,
      code: "PIL-COM-04",
      border: "border-primary/20",
      accent: "text-primary bg-primary/5",
    },
  ];

  const visionPrinciples = [
    {
      emoji: "🤖",
      title: "AI-First",
      desc: "Embracing artificial intelligence as a partner, not a threat.",
      code: "SYS_PRIN_01",
    },
    {
      emoji: "🧠",
      title: "Human-Centric",
      desc: "Technology should amplify human potential, not replace it.",
      code: "SYS_PRIN_02",
    },
    {
      emoji: "⚡",
      title: "Future-Ready",
      desc: "Preparing the next generation for challenges yet to compile.",
      code: "SYS_PRIN_03",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
        
        {/* Alignment wireframe lines */}
        <div className="absolute top-[25%] left-12 right-12 h-[1px] bg-white/[0.02] hidden md:block" />
        <div className="absolute bottom-[15%] left-24 w-12 h-12 border-l border-b border-primary/20 hidden md:block" />

        <div className="container mx-auto px-4 md:px-8 text-left relative z-10">
          <div className="max-w-4xl space-y-6">
            <motion.span 
              className="inline-block px-3 py-1 border border-primary/20 bg-primary/5 text-primary text-[9px] font-mono tracking-[0.25em] uppercase"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              // DOSSIER_INDEX: ABOUT_THE_EXPERIENCE
            </motion.span>
            
            <motion.h1 
              className="font-display text-5xl md:text-7xl xl:text-8xl font-black uppercase tracking-tight leading-[0.9]"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              ABOUT <span className="text-primary font-light">{"{"}</span>ALPHASIA<span className="text-primary font-light">{"}"}</span>
            </motion.h1>

            <motion.p 
              className="text-muted-foreground text-sm max-w-2xl leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              More than a competitive sandbox. Alphasia represents a systematic evolution in how human engineering nodes collaborate alongside intelligence servers.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section - Asymmetric Columns */}
      <section className="py-24 relative border-t border-white/5 bg-[#0C0E12]/20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            {/* Left Column: Diagnostics Label / Side Titles */}
            <div className="lg:col-span-4 space-y-8">
              <ScrollReveal>
                <div className="border-l border-primary/30 pl-4 space-y-2">
                  <span className="font-mono text-[8px] tracking-[0.3em] text-primary block uppercase">// SPEC: BLOCK_02_STORY</span>
                  <h3 className="font-display text-2xl font-bold tracking-tight uppercase">THE ALPHASIA CHRONICLE</h3>
                </div>
              </ScrollReveal>

              <div className="font-mono text-[9px] text-muted-foreground/40 space-y-2 bg-[#0C0E12] border border-white/5 p-4 hidden lg:block">
                <div>// SEC_DUMP_PARAMS:</div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>INTEGRITY_CHECK</span>
                  <span className="text-secondary">OK_SYSTEM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>RESOLVED_PIPELINES</span>
                  <span className="text-primary">04_ACTIVE</span>
                </div>
                <div className="flex justify-between">
                  <span>COMPILER_TARGET</span>
                  <span>VERCEL_DOCK</span>
                </div>
              </div>
            </div>

            {/* Right Column: Staggered Content blocks */}
            <div className="lg:col-span-8 space-y-8 select-text">
              <ScrollReveal className="space-y-6 text-muted-foreground text-sm font-sans leading-relaxed">
                <div className="flex gap-4 items-start">
                  <Target className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-foreground font-display font-bold uppercase tracking-wider text-xs mb-1">ORIGIN INQUIRY</h4>
                    <p>
                      Alphasia was initiated from a core query: What happens when human logic nodes stop fearing machine learning servers and actively synchronize operations? In a fast-evolving digital sector, we recognized the demand for a collaborative arena that doesn't just showcase scripts, but actively compiles them.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <HelpCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-foreground font-display font-bold uppercase tracking-wider text-xs mb-1">PROBLEM SPECS</h4>
                    <p>
                      The primary bottleneck we solve is the wide latency gap between dry theoretical computer architecture and real-world compilation deployment. Frequently, computational concepts remain static data blocks. Alphasia supplies the compiler sandbox, the hardware integration nodes, and the security environment to build tangible modules.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Shield className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-foreground font-display font-bold uppercase tracking-wider text-xs mb-1">THE SYSTEM DIFFERENTIAL</h4>
                    <p>
                      We bypass template competition structures. We generate interactive environments. Every sector challenge mirrors active industrial limits, workshops link directly to computational scientists, and every network packet routed here serves to advance your technical trajectory.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* Vision by Turing Sapiens - Folder Specs Section */}
      <section className="py-24 relative border-t border-b border-white/5 bg-[#0C0E12]/45">
        {/* Technical layout crosshair */}
        <span className="absolute top-0 left-[20%] w-[1px] h-6 bg-primary" />
        
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center mb-16">
            <span className="font-mono text-[9px] text-secondary tracking-[0.25em] uppercase block">// SYS_VISION</span>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
              PHILOSOPHY BY <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">TURING SAPIENS</span>
            </h2>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-xl mx-auto mt-3 font-sans">
              Named after Alan Turing, the architect of computing, and Sapiens, representing carbon intelligence. We exist to build clean interfaces between code and action.
            </p>
          </ScrollReveal>

          {/* Staggered Folder-like rows */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto" staggerDelay={0.12}>
            {visionPrinciples.map((prin) => (
              <StaggerItem key={prin.title} className="h-full">
                <div className="border border-white/5 bg-[#0C0E12] p-8 flex flex-col justify-between h-full relative group hover:border-secondary/20 transition-all duration-300">
                  <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-secondary/30 group-hover:bg-secondary" />
                  
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl filter saturate-[0.85]">{prin.emoji}</span>
                      <span className="font-mono text-[8px] text-muted-foreground/30 group-hover:text-secondary transition-colors font-bold">
                        [{prin.code}]
                      </span>
                    </div>

                    <h4 className="font-display text-md font-bold uppercase tracking-wider text-foreground group-hover:text-secondary transition-colors mb-2">
                      {prin.title}
                    </h4>
                    
                    <p className="text-muted-foreground text-xs font-sans leading-relaxed">
                      {prin.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Core Pillars - Technical Specifications List Grid */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="font-mono text-[9px] text-primary tracking-[0.25em] uppercase block">// SYS_FOUNDATIONS</span>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight mt-1">
              CORE PILLARS
            </h2>
          </ScrollReveal>

          {/* Staggered asymmetric list cards */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto" staggerDelay={0.15}>
            {pillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className={`p-8 border ${pillar.border} bg-[#0C0E12]/80 hover:bg-[#0C0E12] flex flex-col justify-between h-full relative group transition-all duration-350`}>
                  {/* Subtle alignment grid line indicators */}
                  <span className="absolute -top-[1px] left-8 w-4 h-[1.5px] bg-primary/40" />
                  <span className="absolute top-4 right-4 font-mono text-[8px] text-muted-foreground/30 group-hover:text-foreground transition-colors font-bold">
                    [{pillar.code}]
                  </span>

                  <div>
                    <div className={`w-12 h-12 ${pillar.accent} border border-white/5 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105`}>
                      <pillar.icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-display text-lg font-bold uppercase tracking-widest text-foreground group-hover:text-primary transition-colors mb-3">
                      {pillar.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-xs font-sans leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </Layout>
  );
};

export default About;
