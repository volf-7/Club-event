import { useState } from "react";
import { Cpu, Code, Lightbulb, Camera, Keyboard, Clock, Users, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const Events = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "ALL EVENTS" },
    { id: "coding", label: "CODING & HACKS" },
    { id: "general", label: "GENERAL & EXPO" },
    { id: "creative", label: "CREATIVE & MEDIA" },
  ];

  const events = [
    {
      title: "Turing Hacks 4.0",
      description: "28-Hour National Hackathon powered by Devnovate and presented by Hack with India X oppo. Compete for a 1 Lakh+ prize pool.",
      category: "coding",
      difficulty: "Advanced",
      duration: "28 hours",
      teamSize: "2-4",
      icon: Code,
      code: "TUR-HCK-01",
      tools: ["Full Stack", "AI", "Blockchain"],
      image: "/posters/turing-hacks.jpg",
      date: "1 SEP TO 2 SEP",
    },
    {
      title: "CSS WARS",
      description: "HTML, CSS, Creativity. Show off your frontend skills and battle for a prize pool of ₹10,000.",
      category: "coding",
      difficulty: "Intermediate",
      duration: "6 hours",
      teamSize: "Individual",
      icon: Code,
      code: "CSS-WAR-02",
      tools: ["HTML5", "CSS3", "Creativity"],
      image: "/posters/css-wars.jpg",
      date: "2 SEP",
    },
    {
      title: "OPPO Experience Zone",
      description: "Step into the extraordinary. Future starts here. Visit the OPPO Experience Zone to interact with cutting-edge tech.",
      category: "general",
      difficulty: "Beginner",
      duration: "1 day",
      teamSize: "Individual",
      icon: Lightbulb,
      code: "OPP-EXP-03",
      tools: ["Networking", "Tech Showcase"],
      image: "/posters/oppo-zone.jpg",
      date: "1 SEP",
    },
    {
      title: "BLIND BYTE",
      description: "A Blind Coding Challenge. Test your logic and syntax mastery without seeing your screen! Can you code in the dark?",
      category: "coding",
      difficulty: "Advanced",
      duration: "3 hours",
      teamSize: "Individual",
      icon: Keyboard,
      code: "BLD-BYT-04",
      tools: ["C++", "Java", "Python"],
      image: "/posters/blind-byte.jpg",
      date: "2 SEP | 3 PM - 6 PM | Lab 003 AB2",
    },
    {
      title: "LensLore",
      description: "Spot Photography Competition presented by oppo. Capture the essence of the event and win from a ₹10,000 prize pool.",
      category: "creative",
      difficulty: "Intermediate",
      duration: "3 days",
      teamSize: "Individual",
      icon: Camera,
      code: "LNS-LRE-05",
      tools: ["Photography", "Editing", "Creativity"],
      image: "/posters/lenslore.jpg",
      date: "1 SEP TO 3 SEP",
    }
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

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 dot-grid pointer-events-none opacity-15" />
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.span 
            className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[9px] font-mono tracking-[0.25em] uppercase mb-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            // SYSTEM_REGISTRY: CHALLENGES
          </motion.span>
          <motion.h1 
            className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            ACTIVE <span className="text-primary">EVENTS</span>
          </motion.h1>
        </div>
      </section>

      {/* Filter Control Bar */}
      <section className="py-4 sticky top-[57px] md:top-[69px] z-40 bg-[#050608]/90 border-b border-white/5 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 font-mono text-[10px] tracking-widest uppercase transition-all duration-200 border rounded-sm ${
                  activeFilter === filter.id
                    ? "bg-primary border-primary text-[#050608] font-bold shadow-[0_0_15px_rgba(157,78,221,0.5)]"
                    : "bg-[#0C0E12] border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20"
                }`}
              >
                // {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events Grid (Side by side with posters) */}
      <section className="py-24 relative select-text bg-[#050608]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-6xl mx-auto space-y-12">
            {filteredEvents.map((event, index) => {
              const IconComponent = event.icon;
              // Alternate layout left/right
              const isEven = index % 2 === 0;

              return (
                <ScrollReveal key={event.code} delay={0.1}>
                  <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center bg-[#0C0E12] border border-white/5 p-6 md:p-8 rounded-xl hover:border-primary/40 hover:shadow-[0_0_30px_rgba(157,78,221,0.1)] transition-all duration-300 group`}>
                    
                    {/* Poster Side */}
                    <div className="w-full md:w-2/5 shrink-0 relative overflow-hidden rounded-lg border border-white/10 group-hover:border-primary/50 transition-colors">
                      <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                      <img 
                        src={event.image} 
                        alt={`${event.title} Poster`} 
                        className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://placehold.co/600x800/1e1e2f/00f2fe?text=POSTER+MISSING";
                        }}
                      />
                    </div>

                    {/* Details Side */}
                    <div className="w-full md:w-3/5 flex flex-col space-y-6 md:px-4">
                      <div className="flex items-center justify-between">
                        <div className="font-mono text-[10px] text-primary/80 tracking-wider bg-primary/10 px-2 py-1 rounded border border-primary/20">
                          [{event.code}]
                        </div>
                        <span className={`px-2 py-1 border font-mono text-[9px] tracking-widest uppercase rounded ${getDifficultyColor(event.difficulty)}`}>
                          {event.difficulty}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center rounded text-primary">
                            <IconComponent size={16} />
                          </div>
                          <h2 className="font-display text-3xl md:text-4xl font-black uppercase tracking-wider text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all duration-300">
                            {event.title}
                          </h2>
                        </div>
                        <div className="font-mono text-xs text-secondary/90 tracking-widest uppercase mb-4 border-b border-white/5 pb-4">
                          {event.date}
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                          {event.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-4 font-mono text-[10px] text-muted-foreground/80">
                        <div className="flex items-center gap-1.5 bg-[#050608] px-3 py-1.5 rounded border border-white/5">
                          <Clock size={12} className="text-secondary" />
                          <span>{event.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-[#050608] px-3 py-1.5 rounded border border-white/5">
                          <Users size={12} className="text-accent" />
                          <span>{event.teamSize}</span>
                        </div>
                      </div>

                      <div>
                        <div className="font-mono text-[8px] text-muted-foreground/50 uppercase tracking-widest mb-2">// CORE_COMPONENTS</div>
                        <div className="flex flex-wrap gap-2">
                          {event.tools.map((tool) => (
                            <span key={tool} className="px-3 py-1.5 bg-white/5 border border-white/10 font-mono text-[9px] text-foreground tracking-wider uppercase rounded-sm">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4">
                        <motion.button 
                          className="px-6 py-3 bg-primary text-background font-display font-bold text-[10px] tracking-widest uppercase flex items-center gap-2 hover:shadow-[0_0_20px_rgba(157,78,221,0.5)] transition-all duration-300 rounded"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <span>REGISTER NOW</span>
                          <ChevronRight className="w-4 h-4" />
                        </motion.button>
                      </div>

                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {filteredEvents.length === 0 && (
            <motion.div 
              className="text-center py-20 border border-white/5 bg-[#0C0E12] max-w-5xl mx-auto rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="text-destructive font-mono text-xs tracking-widest block uppercase">// ERR: CORE_SECTOR_EMPTY</span>
              <p className="text-muted-foreground text-sm mt-2">No active systems match this sector filter query.</p>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Events;
