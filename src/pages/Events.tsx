import { useState } from "react";
import { Cpu, Code, Bot, Lightbulb, Gamepad2, Shield, Clock, Users, ChevronRight, Terminal as TermIcon, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const Events = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const filters = [
    { id: "all", label: "ALL SECTORS" },
    { id: "ai", label: "AI SYSTEMS" },
    { id: "coding", label: "CODEBASE PIPELINES" },
    { id: "robotics", label: "ROBOTICS NODES" },
    { id: "general", label: "GENERAL INTEL" },
  ];

  const events = [
    {
      title: "Neural Nexus",
      description: "Build a deep neural network model to resolve high-priority healthcare diagnostics. Train deep layers on imbalanced medical telemetry datasets.",
      category: "ai",
      difficulty: "Advanced",
      duration: "48 hours",
      teamSize: "2-4",
      icon: Cpu,
      code: "NEX-AI-01",
      tools: ["PyTorch", "Python", "Docker"],
    },
    {
      title: "Code Crusade",
      description: "Fast-paced competitive programming event focused on optimized algorithmic structures, memory limitations, and cryptographical challenges.",
      category: "coding",
      difficulty: "Intermediate",
      duration: "6 hours",
      teamSize: "Individual",
      icon: Code,
      code: "COD-CRU-02",
      tools: ["C++", "Java", "Python"],
    },
    {
      title: "RoboRumble",
      description: "Architect and script autonomous robotic nodes designed for arena combat. Program real-time tracking, sensors, and collision checks.",
      category: "robotics",
      difficulty: "Advanced",
      duration: "24 hours",
      teamSize: "3-5",
      icon: Bot,
      code: "ROB-RUM-03",
      tools: ["ROS", "C++", "Arduino"],
    },
    {
      title: "Ideathon",
      description: "Pitch groundbreaking integrated tech solutions to industry pioneers. Conceptualize system architectures for complex urban pipelines.",
      category: "general",
      difficulty: "Beginner",
      duration: "12 hours",
      teamSize: "2-4",
      icon: Lightbulb,
      code: "GEN-IDE-04",
      tools: ["System Architecture", "Figma", "Pitch Deck"],
    },
    {
      title: "AI Gaming Arena",
      description: "Train reinforcement learning models that compete in custom gameplay sandboxes. Design agent state-evaluators and check limits.",
      category: "ai",
      difficulty: "Intermediate",
      duration: "24 hours",
      teamSize: "2-3",
      icon: Gamepad2,
      code: "NEX-GAM-05",
      tools: ["OpenAI Gym", "Q-Learning", "Python"],
    },
    {
      title: "CyberQuest",
      description: "Capture the flag security tournament. Exploit code buffer overflows, reverse binary outputs, and trace server networks.",
      category: "coding",
      difficulty: "Advanced",
      duration: "8 hours",
      teamSize: "2-4",
      icon: Shield,
      code: "COD-CYB-06",
      tools: ["Wireshark", "GDB", "Nmap"],
    },
    {
      title: "ML Marathon",
      description: "24-hour hyperparameter tuning sprint. Maximize telemetry accuracy metrics over raw, noisy, unlabeled coordinate datasets.",
      category: "ai",
      difficulty: "Advanced",
      duration: "24 hours",
      teamSize: "2-3",
      icon: Cpu,
      code: "NEX-ML-07",
      tools: ["Scikit-Learn", "XGBoost", "Python"],
    },
    {
      title: "Tech Talks",
      description: "Deliver brief structural showcases to peer panels. Demo your custom code files, active sandbox frameworks, or hardware integrations.",
      category: "general",
      difficulty: "Beginner",
      duration: "30 min",
      teamSize: "Individual",
      icon: Lightbulb,
      code: "GEN-TLK-08",
      tools: ["Public Speaking", "Tech Demo"],
    },
  ];

  const filteredEvents =
    activeFilter === "all"
      ? events
      : events.filter((event) => event.category === activeFilter);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "text-[#00FF66] border-[#00FF66]/20 bg-[#00FF66]/5";
      case "Intermediate":
        return "text-[#FFCC00] border-[#FFCC00]/20 bg-[#FFCC00]/5";
      case "Advanced":
        return "text-[#FF3E3E] border-[#FF3E3E]/20 bg-[#FF3E3E]/5";
      default:
        return "text-primary border-primary/20 bg-primary/5";
    }
  };

  const toggleExpand = (code: string) => {
    setExpandedEvent((prev) => (prev === code ? null : code));
  };

  return (
    <Layout>
      {/* Hero Section */}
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
              // SYSTEM_REGISTRY: CHALLENGES
            </motion.span>
            <motion.h1 
              className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              SECTOR <span className="text-primary">CATALOGUE</span>
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-sm max-w-xl leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Filter target sectors to identify active developer pipelines. Click on any sector record to fetch extended diagnostics parameters.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filter Control Bar */}
      <section className="py-4 sticky top-[57px] md:top-[69px] z-40 bg-[#050608]/90 border-t border-b border-white/5 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-start gap-2.5">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setExpandedEvent(null); // Close active details on filter switch
                }}
                className={`px-3 py-1.5 font-mono text-[9px] tracking-widest uppercase transition-all duration-255 border ${
                  activeFilter === filter.id
                    ? "bg-primary border-primary text-[#050608] font-bold"
                    : "bg-transparent border-white/5 text-muted-foreground hover:text-foreground hover:border-white/15"
                }`}
              >
                // {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Collapsible spreadsheet directory catalog */}
      <section className="py-24 relative select-text">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-5xl mx-auto border border-white/5 bg-[#0C0E12] divide-y divide-white/5">
            
            {/* Header row - Hidden on small mobile */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 font-mono text-[8px] tracking-[0.2em] uppercase text-muted-foreground/60 select-none">
              <div className="col-span-2">// SEC_ID</div>
              <div className="col-span-4">MODULE_NAME</div>
              <div className="col-span-2">SYS_DURATION</div>
              <div className="col-span-2">NODE_LIMIT</div>
              <div className="col-span-2 text-right">DIAG_RISK</div>
            </div>

            {/* Event List Records */}
            <div className="divide-y divide-white/5">
              {filteredEvents.map((event) => {
                const isExpanded = expandedEvent === event.code;
                const IconComponent = event.icon;
                return (
                  <div key={event.code} className="hover:bg-white/[0.01] transition-colors duration-200">
                    
                    {/* Collapsible Trigger Header */}
                    <button
                      onClick={() => toggleExpand(event.code)}
                      className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-6 py-5 items-center font-sans text-xs"
                    >
                      <div className="col-span-2 font-mono text-[10px] text-primary/80 tracking-wider">
                        [{event.code}]
                      </div>
                      
                      <div className="col-span-4 flex items-center gap-3">
                        <div className="w-7 h-7 bg-white/5 border border-white/5 flex items-center justify-center flex-shrink-0 text-muted-foreground group-hover:text-primary">
                          <IconComponent size={13} />
                        </div>
                        <span className="font-display font-bold uppercase tracking-wider text-sm text-foreground">
                          {event.title}
                        </span>
                      </div>

                      <div className="col-span-2 font-mono text-[10px] text-muted-foreground/75 flex items-center gap-1.5">
                        <Clock size={12} className="text-secondary/70 md:hidden" />
                        <span>DUR: {event.duration}</span>
                      </div>

                      <div className="col-span-2 font-mono text-[10px] text-muted-foreground/75 flex items-center gap-1.5">
                        <Users size={12} className="text-accent/70 md:hidden" />
                        <span>SIZE: {event.teamSize}</span>
                      </div>

                      <div className="col-span-2 text-left md:text-right flex items-center justify-between md:justify-end gap-2.5">
                        <span className={`px-2 py-0.5 border font-mono text-[8px] tracking-widest uppercase ${getDifficultyColor(event.difficulty)}`}>
                          {event.difficulty}
                        </span>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-muted-foreground/50"
                        >
                          <ChevronDown size={14} />
                        </motion.div>
                      </div>
                    </button>

                    {/* Expandable Details Drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden bg-[#050608]/40 border-t border-white/[0.03]"
                        >
                          <div className="px-6 py-6 space-y-6 md:pl-28">
                            <div className="max-w-2xl space-y-4">
                              <div className="font-mono text-[8px] text-secondary tracking-widest uppercase">// EXTENDED_SPECIFICATION</div>
                              <p className="text-muted-foreground text-xs leading-relaxed font-sans">
                                {event.description}
                              </p>
                            </div>

                            {/* Injected Compiler Tools list */}
                            <div>
                              <div className="font-mono text-[8px] text-muted-foreground/50 uppercase tracking-widest mb-2">// REQUIRED_COMPILERS</div>
                              <div className="flex flex-wrap gap-2">
                                {event.tools.map((tool) => (
                                  <span
                                    key={tool}
                                    className="px-2 py-1 bg-[#0C0E12] border border-white/5 font-mono text-[9px] text-foreground tracking-wider uppercase"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Initializing trigger link */}
                            <div className="pt-2">
                              <motion.button 
                                className="px-5 py-3 bg-primary/10 border border-primary/30 text-primary font-display text-[9px] tracking-widest uppercase flex items-center gap-2 hover:bg-primary hover:text-background transition-all duration-350"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <span>// REGISTER SENSORS</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                );
              })}
            </div>
          </div>

          {filteredEvents.length === 0 && (
            <motion.div 
              className="text-center py-20 border border-white/5 bg-[#0C0E12] max-w-5xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="text-destructive font-mono text-xs tracking-widest block uppercase">// ERR: CORE_SECTOR_EMPTY</span>
              <p className="text-muted-foreground text-xs mt-1">No telemetry systems match this sector filter query.</p>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Events;
