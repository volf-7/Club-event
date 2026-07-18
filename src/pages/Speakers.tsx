import { useState } from "react";
import { Linkedin, Twitter, Globe } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const Speakers = () => {
  const [hoveredSpeaker, setHoveredSpeaker] = useState<string | null>(null);

  const speakers = [
    {
      name: "Dr. Sarah Chen",
      role: "AI Research Lead",
      organization: "DeepMind",
      bio: "Pioneer in reinforcement learning and neural architecture search. Published 50+ papers on AI safety.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
      social: { linkedin: "#", twitter: "#" },
      code: "PIN-CHEN-01",
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO",
      organization: "TechVentures Inc.",
      bio: "Serial entrepreneur with 3 successful exits. Building the future of autonomous systems.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      social: { linkedin: "#", twitter: "#" },
      code: "PIN-ROD-02",
    },
    {
      name: "Prof. Aisha Patel",
      role: "Department Head",
      organization: "MIT CSAIL",
      bio: "Leading researcher in human-computer interaction and ethical AI development models.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
      social: { linkedin: "#", website: "#" },
      code: "PIN-PAT-03",
    },
    {
      name: "James Wu",
      role: "Founder & CEO",
      organization: "RoboCore",
      bio: "Revolutionizing industrial automation platforms with AI-powered robotics frameworks.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      social: { linkedin: "#", twitter: "#" },
      code: "PIN-WU-04",
    },
    {
      name: "Dr. Elena Vasquez",
      role: "VP of Engineering",
      organization: "OpenAI",
      bio: "Scaling large language models and training high-efficiency transformer architectures.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      social: { twitter: "#", website: "#" },
      code: "PIN-VAS-05",
    },
    {
      name: "Raj Krishnan",
      role: "Principal Scientist",
      organization: "Google Research",
      bio: "Expert in quantum computing algorithms and their active applications in machine learning.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      social: { linkedin: "#", twitter: "#" },
      code: "PIN-KRI-06",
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
              // SYSTEM_REGISTRY: HOST_PIONEERS
            </motion.span>
            <motion.h1 
              className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              INDUSTRY <span className="text-primary">PIONEERS</span>
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-sm max-w-xl leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Inspecting node coordinates of the engineering leaders presenting live telemetry architectures at Alphasia Nexus.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Speakers Grid */}
      <section className="py-24 relative select-text">
        <div className="container mx-auto px-4 md:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto" staggerDelay={0.08}>
            {speakers.map((speaker) => (
              <StaggerItem key={speaker.name} className="h-full">
                <div
                  className="border border-white/5 bg-[#0C0E12] p-6 relative overflow-hidden group hover:border-primary/20 transition-all duration-300 flex flex-col justify-between h-full"
                  onMouseEnter={() => setHoveredSpeaker(speaker.name)}
                  onMouseLeave={() => setHoveredSpeaker(null)}
                >
                  {/* Outer brutalist corners */}
                  <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-primary/20 group-hover:bg-primary transition-colors" />

                  <div>
                    {/* Header Code and Organization */}
                    <div className="flex items-center justify-between font-mono text-[8px] text-muted-foreground/50 mb-6 uppercase tracking-wider">
                      <span>[{speaker.code}]</span>
                      <span className="text-primary/75 font-bold">{speaker.organization}</span>
                    </div>

                    {/* Image with Industrial Layout border */}
                    <div className="relative w-36 h-36 mx-auto mb-6 bg-card border border-white/10 group-hover:border-primary/30 transition-colors p-2">
                      <div className="relative w-full h-full overflow-hidden bg-background">
                        <img
                          src={speaker.image}
                          alt={speaker.name}
                          className="w-full h-full object-cover filter saturate-[0.6] group-hover:saturate-[1] group-hover:scale-105 transition-all duration-300"
                        />
                      </div>
                      
                      {/* Blueprint Corner Accents */}
                      <span className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b border-r border-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Info text */}
                    <div className="text-center space-y-1.5">
                      <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground group-hover:text-primary transition-colors">
                        {speaker.name}
                      </h3>
                      <p className="text-secondary font-mono text-[9px] uppercase tracking-widest">{speaker.role}</p>
                    </div>

                    {/* Description - Spring height expand */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: hoveredSpeaker === speaker.name ? "auto" : 0,
                        opacity: hoveredSpeaker === speaker.name ? 1 : 0
                      }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden text-center"
                    >
                      <p className="text-muted-foreground text-xs font-sans leading-relaxed border-t border-white/5 pt-4 mt-4 max-w-xs mx-auto">
                        {speaker.bio}
                      </p>
                    </motion.div>
                  </div>

                  {/* Social links bar */}
                  <div className="flex items-center justify-center gap-2 border-t border-white/5 pt-4 mt-6">
                    {speaker.social.linkedin && (
                      <a
                        href={speaker.social.linkedin}
                        className="w-8 h-8 border border-white/5 bg-background/50 hover:bg-primary/10 hover:text-primary hover:border-primary/20 flex items-center justify-center text-muted-foreground transition-all duration-250 rounded-none text-xs font-mono"
                      >
                        LN
                      </a>
                    )}
                    {speaker.social.twitter && (
                      <a
                        href={speaker.social.twitter}
                        className="w-8 h-8 border border-white/5 bg-background/50 hover:bg-primary/10 hover:text-primary hover:border-primary/20 flex items-center justify-center text-muted-foreground transition-all duration-250 rounded-none text-xs font-mono"
                      >
                        TW
                      </a>
                    )}
                    {speaker.social.website && (
                      <a
                        href={speaker.social.website}
                        className="w-8 h-8 border border-white/5 bg-background/50 hover:bg-primary/10 hover:text-primary hover:border-primary/20 flex items-center justify-center text-muted-foreground transition-all duration-250 rounded-none text-xs font-mono"
                        aria-label="Website"
                      >
                        WS
                      </a>
                    )}
                  </div>

                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* More Speakers Coming Soon Slot */}
      <section className="py-12 border-t border-white/5 bg-[#0C0E12]/10">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal className="max-w-xl mx-auto text-center border border-white/5 bg-[#0C0E12] p-8 relative">
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-primary/30" />
            <div className="w-10 h-10 border border-primary/20 bg-primary/5 flex items-center justify-center mx-auto mb-4 font-mono text-sm font-bold text-primary animate-pulse">
              *
            </div>
            <h3 className="font-display text-md font-bold uppercase tracking-wider mb-2">
              ADDITIONAL SECTORS STREAMING SOON
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed font-sans max-w-sm mx-auto">
              We are finalizing scheduling coordinates with remaining node researchers. Stay tuned for future diagnostic details.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Speakers;
