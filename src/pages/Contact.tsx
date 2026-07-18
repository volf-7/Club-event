import { useState } from "react";
import { Mail, MapPin, Send, Github, Twitter, Linkedin, Instagram, Terminal as TermIcon } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  const socialLinks = [
    { icon: Twitter, href: "#", label: "TW" },
    { icon: Instagram, href: "#", label: "IG" },
    { icon: Linkedin, href: "#", label: "LN" },
    { icon: Github, href: "#", label: "GH" },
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
              // CONTEXT: SUPPORT_TELEMETRY
            </motion.span>
            <motion.h1 
              className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              CONTACT <span className="text-primary">TERMINAL</span>
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-sm max-w-xl leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Isolate queries or coordinate pathways. Transmit packet details using the terminal interface below.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 relative select-text">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
            
            {/* Left side: Technical Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <ScrollReveal>
                <div className="border-l border-primary/30 pl-4 space-y-2">
                  <span className="font-mono text-[8px] tracking-[0.3em] text-primary block uppercase">// SPEC: BLOCK_03_CHANNELS</span>
                  <h3 className="font-display text-2xl font-bold tracking-tight uppercase">SUPPORT DIRECTORY</h3>
                </div>
              </ScrollReveal>

              {/* Technical parameter indices */}
              <StaggerContainer className="space-y-4" staggerDelay={0.08}>
                
                <StaggerItem>
                  <div className="border border-white/5 bg-[#0C0E12] p-6 relative group hover:border-primary/20 transition-all duration-300">
                    <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-primary/20" />
                    
                    <div className="flex gap-4 items-start">
                      <div className="w-9 h-9 bg-primary/5 border border-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="font-display font-bold uppercase tracking-wider text-xs text-foreground">
                          EMAIL COORDINATES
                        </h4>
                        <a
                          href="mailto:turingsapiens@college.edu"
                          className="font-mono text-xs text-primary hover:text-secondary transition-colors"
                        >
                          turingsapiens@college.edu
                        </a>
                        <p className="text-[10px] text-muted-foreground font-sans">
                          Expected compiler responses: &lt; 24 hours
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="border border-white/5 bg-[#0C0E12] p-6 relative group hover:border-secondary/20 transition-all duration-300">
                    <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-secondary/20" />
                    
                    <div className="flex gap-4 items-start">
                      <div className="w-9 h-9 bg-secondary/5 border border-secondary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-secondary" />
                      </div>
                      <div className="space-y-1.5 font-sans text-xs text-muted-foreground leading-relaxed">
                        <h4 className="font-display font-bold uppercase tracking-wider text-xs text-foreground">
                          PHYSICAL LOCATION
                        </h4>
                        <div className="font-mono text-[10px] text-foreground">// LAT_LONG: Bengaluru, IN</div>
                        <p>
                          Turing Sapiens Club Room<br />
                          Tech Department, Main Building<br />
                          University Campus coordinates
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>

              </StaggerContainer>

              {/* Monospace Social Links */}
              <ScrollReveal delay={0.2} className="space-y-3">
                <h4 className="font-display font-bold uppercase tracking-wider text-xs text-foreground pl-1">
                  CONNECTION_LINKS:
                </h4>
                <div className="flex gap-2">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      className="w-9 h-9 border border-white/5 bg-background/50 hover:bg-primary hover:text-background hover:border-primary flex items-center justify-center text-xs font-mono text-muted-foreground transition-all duration-250 rounded-none"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {social.label}
                    </motion.a>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right side: Input Message Form Panel */}
            <ScrollReveal direction="right" className="lg:col-span-7">
              <div className="border border-white/5 bg-[#0C0E12] p-8 md:p-10 relative">
                
                {/* Form header log */}
                <div className="flex items-center gap-2 border-b border-white/5 pb-4 mb-8 select-none">
                  <TermIcon className="w-4 h-4 text-primary animate-pulse" />
                  <span className="font-mono text-[10px] text-primary tracking-widest font-bold uppercase">
                    SYS_FORM: INJECT_CONTACT_PACKET
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                        User Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                        placeholder="Your Name"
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
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      Packet Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                      placeholder="e.g. SENSOR_CALIBRATION_QUERY"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                      Message Content
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050608]/50 border border-white/10 focus:border-primary text-foreground text-xs outline-none transition-colors rounded-none resize-none placeholder:text-muted-foreground/30 focus:ring-1 focus:ring-primary/20"
                      placeholder="type packet details here..."
                    />
                  </div>

                  <div>
                    <motion.button
                      type="submit"
                      className="w-full py-4 bg-primary text-background font-display text-[10px] tracking-[0.25em] uppercase flex items-center justify-center gap-2 hover:opacity-95 transition-opacity duration-200"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <span>TRANSMIT PACKET DATA</span>
                      <Send className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
