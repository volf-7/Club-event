import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Code, Lightbulb, Users, Zap, Trophy, Globe, Shield, Terminal as TermIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const Index = () => {
  // Command Terminal States
  const [activeConnections, setActiveConnections] = useState(148);
  const [terminalInput, setTerminalInput] = useState("");
  const [logs, setLogs] = useState<string[]>([
    "SYS_INIT: SECURING TURING_SAPIENS_NODE_0...",
    "SEC_KEY: INJECTING AUTHENTICATED KEYFLOW...",
    "COORDS: MAPPED TO BENGALURU_SECTOR_V2...",
    "LOG: ALPHASIA NEXUS TERMINAL READY.",
    "TYPE 'help' FOR ACTIVE SYS OPERATIONS.",
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const connInterval = setInterval(() => {
      setActiveConnections((prev) => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 4500);

    return () => clearInterval(connInterval);
  }, []);

  useEffect(() => {
    // Keep terminal scrolled to bottom
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = terminalInput.trim().toLowerCase();
    if (!input) return;

    let response: string[] = [];
    switch (input) {
      case "help":
        response = [
          `> ${terminalInput}`,
          "AVAILABLE SECURE SYSTEMS:",
          "  about   - Dumps dossier overview of Alphasia",
          "  events  - Isolates event sector catalogue links",
          "  system  - Core diagnostics telemetry readouts",
          "  clear   - Purges compiler terminal log files",
        ];
        break;
      case "about":
        response = [
          `> ${terminalInput}`,
          "ALPHASIA NEXUS: A computational sandbox engineered",
          "by the Turing Sapiens club. Crafted as a collaborative",
          "platform where human carbon nodes synthesize solutions",
          "alongside artificial intelligence subsystems.",
        ];
        break;
      case "events":
        response = [
          `> ${terminalInput}`,
          "ACTIVE CONVERGENCE PICTORIALS:",
          "  Sector 01: AI Systems (Neural Nexus)",
          "  Sector 02: Codebases (Code Crusade)",
          "  Sector 03: Robotics Nodes (RoboRumble)",
          "Type command 'register' or use links to proceed.",
        ];
        break;
      case "system":
        response = [
          `> ${terminalInput}`,
          `DIAGNOSTICS: RUNNING`,
          `  - SYSTEM INTEGRITY: 100% SECURE`,
          `  - CORE THREADS: TURING_NODE_0`,
          `  - TELEMETRY CONNECTS: ${activeConnections}`,
          `  - RISK MATRIX: COMPILING_LIVE`,
        ];
        break;
      case "clear":
        setLogs([]);
        setTerminalInput("");
        return;
      default:
        response = [
          `> ${terminalInput}`,
          `err: command '${input}' not mapped in registry.`,
          "Type 'help' for support diagnostics.",
        ];
    }

    setLogs((prev) => [...prev, ...response]);
    setTerminalInput("");
  };

  const stats = [
    { value: "5000+", label: "Participants", icon: Users, desc: "Global attendance mapped", size: "col-span-1 md:col-span-2" },
    { value: "25+", label: "Events", icon: Trophy, desc: "Active tech sub-sectors", size: "col-span-1" },
    { value: "10+", label: "Domains", icon: Globe, desc: "Research/dev pipelines", size: "col-span-1" },
    { value: "100K+", label: "Impact", icon: Zap, desc: "Calculated community reach", size: "col-span-1 md:col-span-2" },
  ];

  const experiences = [
    {
      title: "AI & Machine Learning",
      description: "Harness artificial intelligence, train neural network nodes, and deploy predictive systems for high-stakes telemetry tasks.",
      icon: Cpu,
      sector: "SECTOR_01: INTELLIGENCE",
      tools: ["TensorFlow", "PyTorch", "OpenCV"],
      active: true,
    },
    {
      title: "Competitive Coding",
      description: "Compile optimized algorithms, crack cryptographic keys, and battle in real-time speed coding arenas under strict runtimes.",
      icon: Code,
      sector: "SECTOR_02: CODEBASE",
      tools: ["C++", "Python", "Rust"],
      active: false,
    },
    {
      title: "Innovation Labs",
      description: "Architect hardware prototypes, script custom automations, and pitch groundbreaking hardware-software integrated designs.",
      icon: Lightbulb,
      sector: "SECTOR_03: INITIATIVE",
      tools: ["Raspberry Pi", "Arduino", "Embedded C"],
      active: false,
    },
  ];

  const [activeExp, setActiveExp] = useState(0);

  // Marquee items
  const marqueeItems = [
    "ALPHASIA NEXUS GENERATION",
    "TURING SAPIENS CORES CONVERGING",
    "SECTOR_01_AI",
    "SECTOR_02_CODE",
    "SECTOR_03_HARDWARE",
    "NODE_STATUS: ONLINE",
    "CONNECTING TELEMETRY PIXELS",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-36">
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
        
        {/* Editorial Layout Lines */}
        <div className="absolute left-8 right-8 top-[15%] bottom-[10%] border-l border-r border-white/[0.03] pointer-events-none hidden md:block" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[9px] font-mono tracking-[0.25em] uppercase"
            >
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping" />
              // TURING_SYS: CORE_ALPHASIA_2026
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                className="font-display text-6xl sm:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9] uppercase"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  ALPHASIA
                </span>
                <span className="block text-foreground tracking-tight">
                  NEXUS_INIT
                </span>
              </motion.h1>
              
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="h-[1px] bg-gradient-to-r from-primary via-white/10 to-transparent origin-left w-3/4"
              />
            </div>

            <motion.p
              className="text-muted-foreground text-sm max-w-lg leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A collaborative engineering playground where human carbon nodes and artificial neural clusters synthesize solutions. Compile, debug, and construct the next iteration of intelligent architecture.
            </motion.p>

            {/* Micro Telemetry Readout */}
            <motion.div
              className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 font-mono text-[9px] text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div>
                <span className="text-primary block font-bold">// INTEGRITY:</span>
                <span>SECURE_VAL_05</span>
              </div>
              <div>
                <span className="text-secondary block font-bold">// STREAMS:</span>
                <span>ACTIVE ({activeConnections})</span>
              </div>
              <div>
                <span className="text-accent block font-bold">// SECTOR:</span>
                <span>BENGALURU_LAT_12.9</span>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-4 pt-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Link
                to="/register"
                className="btn-primary relative group flex items-center gap-2 tracking-widest text-[10px] py-4 px-8 border border-primary/20 bg-primary text-background"
              >
                <span>ENTER SYSTEM GATEWAY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="border border-white/10 hover:border-primary/50 text-foreground hover:text-primary transition-all duration-300 py-4 px-8 tracking-widest text-[10px] font-display uppercase relative group"
              >
                <span>QUERY DOSSIER</span>
                <span className="absolute top-0 right-0 w-1 h-1 bg-primary/40 group-hover:bg-primary" />
                <span className="absolute bottom-0 left-0 w-1 h-1 bg-primary/40 group-hover:bg-primary" />
              </Link>
            </motion.div>
          </div>

          {/* Hero Right Content - Interactive Code Terminal Widget */}
          <motion.div
            className="lg:col-span-5 w-full bg-[#0C0E12]/95 border border-white/10 p-6 flex flex-col justify-between h-[380px] relative shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Corner crosshairs */}
            <span className="absolute -top-[1px] -left-[1px] w-3 h-[1px] bg-primary" />
            <span className="absolute -top-[1px] -left-[1px] w-[1px] h-3 bg-primary" />
            <span className="absolute -bottom-[1px] -right-[1px] w-3 h-[1px] bg-primary" />
            <span className="absolute -bottom-[1px] -right-[1px] w-[1px] h-3 bg-primary" />

            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <TermIcon className="w-3.5 h-3.5 text-primary animate-pulse" />
                <span className="font-mono text-[9px] tracking-widest text-primary font-bold">ALPHASIA_COMPILER_SH</span>
              </div>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-white/10" />
                <span className="w-1.5 h-1.5 bg-white/10" />
                <span className="w-1.5 h-1.5 bg-primary/30" />
              </div>
            </div>

            {/* Terminal output box */}
            <div className="flex-1 my-4 font-mono text-[10px] space-y-2 text-muted-foreground overflow-y-auto pr-2 custom-scrollbar select-text leading-relaxed">
              {logs.map((log, i) => (
                <div key={i} className="flex items-start gap-1">
                  <span className="text-primary select-none">&gt;</span>
                  <span className={log.startsWith("SYS_") || log.includes("READY") ? "text-secondary" : log.startsWith("err") ? "text-destructive" : ""}>
                    {log}
                  </span>
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Interactive Shell Input */}
            <form onSubmit={handleTerminalSubmit} className="border-t border-white/5 pt-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                <span className="text-secondary select-none">guest@alphasia:~#</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="type command..."
                  className="flex-1 bg-transparent text-foreground border-none outline-none caret-primary placeholder-muted-foreground/30 font-mono text-[10px]"
                />
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Marquee Sponsor/Highlight Ticker */}
      <div className="border-t border-b border-white/5 bg-[#0C0E12] py-4 overflow-hidden relative select-none">
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050608] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050608] to-transparent z-10 pointer-events-none" />
        
        <motion.div
          className="flex whitespace-nowrap gap-16 text-[9px] font-mono tracking-[0.3em] uppercase text-muted-foreground/60"
          animate={{ x: [0, -600] }}
          transition={{
            ease: "linear",
            duration: 22,
            repeat: Infinity,
          }}
        >
          {Array.from({ length: 4 }).flatMap(() => marqueeItems).map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-2">
              <span className="w-1 h-1 bg-primary" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* What is Alphasia - Teaser (Editorial Layout) */}
      <section className="py-28 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
            {/* Left structural side label */}
            <div className="lg:col-span-3 border-l border-primary/20 pl-4 py-2 font-mono text-[9px] text-primary/70 tracking-widest uppercase">
              // SPECIFICATION: BLOCK_01
              <div className="text-muted-foreground mt-1">DOSSIER_INDEX // STATUS: UNLOCKED</div>
            </div>

            {/* Right main story detail */}
            <div className="lg:col-span-9 space-y-6">
              <ScrollReveal>
                <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-none">
                  A Collaborative Computational Sandbox for <span className="text-primary">Innovators</span>.
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="text-muted-foreground text-sm font-sans leading-relaxed max-w-2xl">
                  Alphasia represents a technological cross-point. Organised by the Turing Sapiens society, it brings developer units, AI scientists, and roboticists together in a series of live system integrations. Rather than traditional mock sprints, participants deploy active configurations, challenge security constraints, and pitch structural models.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 font-mono text-[9px] text-primary tracking-widest hover:text-secondary uppercase border-b border-primary/20 pb-1 hover:border-secondary transition-colors"
                  >
                    DEPLOY DOSSIER MODULES <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Stats Dashboard */}
      <section className="py-20 relative border-t border-b border-white/5 bg-[#0C0E12]/30">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal className="mb-12 text-center md:text-left">
            <span className="font-mono text-[9px] text-primary tracking-widest uppercase">// CORE_METRICS</span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight uppercase mt-1">TELEMETRY_STATISTICS</h2>
          </ScrollReveal>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {stats.map((stat, i) => (
              <ScrollReveal
                key={stat.label}
                delay={i * 0.08}
                className={`${stat.size} border border-white/5 bg-[#0C0E12] p-8 flex flex-col justify-between relative group hover:border-primary/20 transition-colors duration-300`}
              >
                {/* Micro tech indicators */}
                <span className="absolute top-4 right-4 font-mono text-[8px] text-muted-foreground/35">
                  [NODE_0{i + 1}]
                </span>

                <div>
                  <stat.icon className="w-5 h-5 text-primary mb-6 group-hover:rotate-12 transition-transform duration-300" />
                  <div className="font-display text-5xl md:text-6xl font-black tracking-tighter text-foreground mb-2">
                    {stat.value}
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <div className="text-foreground text-[10px] font-mono tracking-widest uppercase mb-1">{stat.label}</div>
                  <div className="text-muted-foreground text-[9px] font-mono leading-tight">{stat.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Active Domains (Asymmetric List Directory Layout) */}
      <section className="py-28 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-center">
            
            {/* Left Column: Asymmetric directory lists */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal className="mb-8">
                <span className="font-mono text-[9px] text-primary tracking-widest uppercase">// SEC_CATALOGUE</span>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight uppercase mt-1">ACTIVE DOMAINS</h2>
                <p className="text-muted-foreground text-xs font-sans mt-2">
                  Hover or select an active pipeline to inspect system parameters.
                </p>
              </ScrollReveal>

              <div className="space-y-4">
                {experiences.map((exp, index) => {
                  const isActive = activeExp === index;
                  return (
                    <button
                      key={exp.title}
                      onClick={() => setActiveExp(index)}
                      className={`w-full text-left p-5 border transition-all duration-300 flex items-center justify-between ${
                        isActive
                          ? "border-primary bg-primary/5 text-foreground"
                          : "border-white/5 hover:border-white/20 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-[9px] text-primary/60 font-bold">
                          0{index + 1}.
                        </span>
                        <span className="font-display text-sm tracking-widest uppercase font-bold">
                          {exp.title}
                        </span>
                      </div>
                      <span className="font-mono text-[8px] tracking-wider text-muted-foreground/40 uppercase">
                        {exp.sector.split(":")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Selected Info Board */}
            <div className="lg:col-span-6 h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#0C0E12] border border-white/10 p-8 relative flex flex-col justify-between min-h-[320px]"
                >
                  {/* Subtle decorative grid markings */}
                  <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-secondary/40" />
                  <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-secondary/40" />

                  <div>
                    <span className="font-mono text-[9px] text-secondary tracking-widest block mb-2">
                      {experiences[activeExp].sector}
                    </span>
                    
                    <h3 className="font-display text-xl font-bold mb-4 tracking-wide text-foreground uppercase">
                      {experiences[activeExp].title}
                    </h3>
                    
                    <p className="text-muted-foreground text-xs leading-relaxed font-sans mb-8">
                      {experiences[activeExp].description}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-[8px] text-muted-foreground/50 uppercase tracking-widest mb-2">// INJECTED_COMPILERS:</div>
                    <div className="flex flex-wrap gap-2">
                      {experiences[activeExp].tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-1 bg-white/5 border border-white/5 font-mono text-[9px] text-foreground tracking-wider uppercase"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <ScrollReveal className="text-center mt-16">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 border border-primary/40 bg-primary/5 hover:bg-primary text-primary hover:text-background px-6 py-4.5 font-display text-[10px] tracking-widest uppercase transition-all duration-300 relative group overflow-hidden"
            >
              <span>SYS.CATALOGUE: isolate challenges</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Final Call-to-Action Terminal */}
      <section className="py-28 relative border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 dot-grid pointer-events-none opacity-10" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center space-y-6">
          <ScrollReveal>
            <span className="font-mono text-[9px] text-primary tracking-widest uppercase">// ACCESS_DOCK: PENDING</span>
            <h2 className="font-display text-4xl md:text-6xl font-black mb-6 tracking-tight uppercase leading-none max-w-2xl mx-auto">
              Initialize Your <span className="text-primary">Connection</span> Node.
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-md mx-auto font-sans">
              Inject your user credentials before gateway windows time-out. Registry sockets require immediate node validation.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2} className="pt-4">
            <Link
              to="/register"
              className="btn-primary relative group inline-flex items-center gap-2.5 tracking-widest text-[10px] py-4.5 px-10 border border-primary/20 bg-primary text-background"
            >
              <span>CONNECT USER TERMINAL</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
