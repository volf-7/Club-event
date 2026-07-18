import { useState } from "react";
import { User, Users, UsersRound, Check, ArrowRight, Terminal as TermIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const Register = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    year: "",
    teamName: "",
  });

  const registrationTypes = [
    {
      id: "participant",
      title: "Participant Node",
      icon: User,
      description: "Join as an individual competitor mapping challenges.",
      benefits: [
        "Access to all sector challenges",
        "Workshop compilation modules",
        "Professional node networking",
        "Verification certificate",
        "Official technical swags",
      ],
      code: "ROLE_INDIV_01",
    },
    {
      id: "volunteer",
      title: "Volunteer Node",
      icon: UsersRound,
      description: "Support coordinator pipelines for the convergence event.",
      benefits: [
        "Behind-the-scenes system logs",
        "Node coordination leadership",
        "Priority for future events",
        "Volunteer verify docket",
        "Special volunteer tool kit",
      ],
      code: "ROLE_COOR_02",
    },
    {
      id: "team",
      title: "Team Node",
      icon: Users,
      description: "Register an aggregated unit for multi-node tasks.",
      benefits: [
        "Direct multi-node coordinate help",
        "Assigned team workspace folders",
        "Multi-node exclusive arenas",
        "Dedicated mentor connections",
        "High-tier team awards",
      ],
      code: "ROLE_CORP_03",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ selectedType, formData });
  };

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
              // CONTEXT: NODE_ESTABLISHMENT
            </motion.span>
            <motion.h1 
              className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              CONNECT <span className="text-primary">TERMINAL</span>
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-sm max-w-xl leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Initialize coordinates and select your systemic role. Input details below to inject validation keys into our records database.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Path selectors */}
      <section className="py-24 relative border-t border-white/5 bg-[#0C0E12]/10 select-text">
        <div className="container mx-auto px-4 md:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="font-mono text-[9px] text-primary tracking-widest uppercase block">// SYSTEM_ROLES</span>
            <h2 className="font-display text-3xl font-extrabold uppercase mt-1">CHOOSE YOUR GATEWAY PATH</h2>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20" staggerDelay={0.08}>
            {registrationTypes.map((type) => (
              <StaggerItem key={type.id} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`text-left w-full border p-6 flex flex-col justify-between h-full relative group transition-all duration-300 ${
                    selectedType === type.id
                      ? "border-primary bg-primary/[0.02]"
                      : "border-white/5 bg-[#0C0E12] hover:border-white/20"
                  }`}
                >
                  {/* Visual selectors indicator */}
                  <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-primary/20 group-hover:bg-primary transition-colors" />

                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className={`w-10 h-10 border flex items-center justify-center transition-colors ${
                          selectedType === type.id
                            ? "bg-primary border-primary text-[#050608]"
                            : "bg-white/5 border-white/5 text-primary"
                        }`}
                      >
                        <type.icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="font-mono text-[8px] text-muted-foreground/40 group-hover:text-primary transition-colors font-bold">
                        [{type.code}]
                      </div>
                    </div>

                    <h3 className="font-display text-md font-bold uppercase tracking-wider text-foreground mb-1">
                      {type.title}
                    </h3>
                    <p className="text-muted-foreground text-xs font-sans leading-relaxed mb-6">
                      {type.description}
                    </p>

                    <ul className="space-y-2 border-t border-white/5 pt-4">
                      {type.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-xs text-muted-foreground font-sans">
                          <Check className="w-3.5 h-3.5 text-secondary flex-shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Registration Input Form */}
          <ScrollReveal className="max-w-2xl mx-auto">
            <div className="border border-white/5 bg-[#0C0E12] p-8 md:p-12 relative">
              
              {/* Form header */}
              <div className="flex items-center gap-2 border-b border-white/5 pb-4 mb-8">
                <TermIcon className="w-4 h-4 text-primary animate-pulse" />
                <span className="font-mono text-[10px] text-primary tracking-widest font-bold uppercase">
                  {selectedType
                    ? `SYS_FORM: REGISTER_AS_${selectedType.toUpperCase()}`
                    : "SYS_FORM: INITIALIZATION_PENDING"}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                      placeholder="e.g. Alan Turing"
                    />
                  </div>
                  
                  <div>
                    <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      Email Coordinates
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                      placeholder="e.g. turing@sapiens.edu"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      Phone Telemetry
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                      placeholder="e.g. +91 98765 43210"
                    />
                  </div>
                  
                  <div>
                    <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      Host College/University
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                      placeholder="Your Institution"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      Year of Study
                    </label>
                    <select
                      required
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none focus:ring-1 focus:ring-primary/20"
                    >
                      <option value="" className="bg-[#0C0E12]">Select Year Option</option>
                      <option value="1" className="bg-[#0C0E12]">1st Year Node</option>
                      <option value="2" className="bg-[#0C0E12]">2nd Year Node</option>
                      <option value="3" className="bg-[#0C0E12]">3rd Year Node</option>
                      <option value="4" className="bg-[#0C0E12]">4th Year Node</option>
                      <option value="pg" className="bg-[#0C0E12]">Post Graduate Node</option>
                    </select>
                  </div>
                  
                  <AnimatePresence>
                    {selectedType === "team" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                          Team Designation Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.teamName}
                          onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                          className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                          placeholder="Team Designator Name"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-4">
                  <motion.button
                    type="submit"
                    disabled={!selectedType}
                    className={`w-full py-4 font-display text-[10px] tracking-[0.25em] uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
                      selectedType
                        ? "bg-primary text-background hover:opacity-95"
                        : "bg-muted text-muted-foreground/45 border border-white/5 cursor-not-allowed"
                    }`}
                    whileHover={selectedType ? { scale: 1.01 } : {}}
                    whileTap={selectedType ? { scale: 0.99 } : {}}
                  >
                    <span>COMPILE REGISTRY INJECTION</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Register;
