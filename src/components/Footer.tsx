import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Instagram, Mail, ShieldCheck, Cpu } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Timeline", path: "/timeline" },
    { name: "Speakers", path: "/speakers" },
    { name: "Register", path: "/register" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  return (
    <footer className="relative bg-[#0C0E12] border-t border-white/5 overflow-hidden">
      {/* Structural layout grid lines */}
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-[20%] bottom-0 w-[1px] bg-white/[0.03] hidden lg:block" />
      <div className="absolute top-0 left-[80%] bottom-0 w-[1px] bg-white/[0.03] hidden lg:block" />

      <div className="container mx-auto px-4 md:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Dossier / System Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <Link
                to="/"
                className="font-display text-2xl font-bold tracking-[0.2em] text-foreground inline-flex items-center gap-1.5 uppercase hover:opacity-90"
              >
                <span className="text-primary font-mono font-light">{"{"}</span>
                <span>ALPHASIA</span>
                <span className="text-primary font-mono font-light">{"}"}</span>
              </Link>
              <div className="font-mono text-[8px] tracking-widest text-primary/75 uppercase mt-1">
                // SYSTEM_DIAGNOSTICS_MODULE_INIT
              </div>
            </div>

            <p className="text-muted-foreground text-xs leading-relaxed max-w-sm font-sans">
              An interactive computational sandbox designed by the Turing Sapiens club. Elevating the synthesis of artificial and human intelligence nodes.
            </p>

            <div className="font-mono text-[9px] text-muted-foreground/60 space-y-1.5 border-l border-primary/20 pl-4 py-1.5">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-secondary" />
                <span>INTEGRITY_CHECK: 100% OK</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-primary animate-pulse" />
                <span>HOST_THREAD: TURING_SAPIENS_NODE_0</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 border border-white/5 bg-background/50 hover:bg-primary hover:text-[#050608] hover:border-primary flex items-center justify-center text-muted-foreground transition-all duration-300 rounded-none relative group"
                >
                  <social.icon size={14} className="group-hover:scale-110 transition-transform" />
                  <span className="absolute top-0 left-0 w-1 h-1 bg-primary/20 pointer-events-none group-hover:hidden" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Connections Index */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-[10px] tracking-[0.25em] text-foreground uppercase border-b border-white/5 pb-2 mb-4 font-bold">
              SYS_CHANNELS
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-mono text-[10px] text-muted-foreground hover:text-primary transition-colors duration-250 uppercase flex items-center gap-1"
                  >
                    <span className="text-primary/45 font-light">&gt;</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Support/Contact info */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display text-[10px] tracking-[0.25em] text-foreground uppercase border-b border-white/5 pb-2 mb-4 font-bold">
              TERMINAL_INQUIRIES
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:turingsapiens@college.edu"
                className="font-mono text-[10px] text-muted-foreground hover:text-primary transition-colors duration-250 flex items-center gap-2"
              >
                <Mail size={12} className="text-primary" />
                <span>turingsapiens@college.edu</span>
              </a>

              <div className="font-mono text-[9px] text-muted-foreground/60 space-y-1 bg-background/30 border border-white/5 p-3 leading-relaxed">
                <div>// SEC_LOCATION_DUMP:</div>
                <div className="text-foreground">Turing Sapiens Club</div>
                <div>Tech Dept, University Campus</div>
                <div>Bengaluru Sector, India</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Log */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[9px] text-muted-foreground/50">
          <div className="flex items-center gap-2">
            <span>PLATFORM: VERCEL</span>
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span>BUILD: v2.8.5-LATEST</span>
          </div>
          <div>
            © {new Date().getFullYear()} ALPHASIA_NEXUS. LICENSE: MIT_TURING.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
