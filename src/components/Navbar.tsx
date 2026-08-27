import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/", code: "00" },
  { name: "About", path: "/about", code: "01" },
  { name: "Events", path: "/events", code: "02" },
  { name: "Timeline", path: "/timeline", code: "03" },
  { name: "Sponsors", path: "/sponsors", code: "04" },
  { name: "Contact", path: "/contact", code: "05" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sysTime, setSysTime] = useState("");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    
    const updateTime = () => {
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      setSysTime(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#0C0E12]/90 backdrop-blur-md py-2.5 border-primary/20 shadow-[0_8px_30px_rgb(0,0,0,0.4)]"
          : "bg-[#050608]/40 backdrop-blur-sm py-4.5 border-white/5"
      }`}
    >
      {/* Top telemetry status bar */}
      <div className="hidden lg:block border-b border-white/5 pb-1 mb-2 px-8">
        <div className="flex items-center justify-between text-[8px] font-mono tracking-[0.2em] text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-primary">
              <span className="w-1 h-1 bg-primary rounded-full animate-pulse" />
              ALPHASIA_SYS: ONLINE
            </span>
            <span>NODE_COORDS: [12.9716° N, 77.5946° E]</span>
            <span>SHIELD_ENCRYPTION: AES_256_ACTIVE</span>
          </div>
          <div className="flex items-center gap-4">
            <span>SYS_CLOCK: {sysTime}</span>
            <span className="text-secondary font-bold">SYS_MODE: COMPILING_LIVE</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with technical brackets */}
          <Link
            to="/"
            className="font-display text-lg md:text-xl font-bold tracking-[0.25em] flex items-center gap-1 uppercase hover:opacity-90"
          >
            <span className="text-primary font-mono select-none font-light">{"{"}</span>
            <span className="text-foreground font-black">ALPHASIA</span>
            <span className="text-primary font-mono select-none font-light">{"}"}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 font-display text-[10px] tracking-[0.2em] uppercase transition-colors relative duration-200 group ${
                    isActive ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-mono text-[8px] text-primary/65 mr-1.5">
                    {link.code}
                  </span>
                  {link.name}

                  {/* Sliding layoutId underline marker */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLinkUnderline"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Action Trigger Button */}
          <div className="flex items-center gap-4">
            <Link
              to="/register"
              className="hidden lg:inline-flex items-center gap-2 border border-primary/45 bg-primary/5 hover:bg-primary text-primary hover:text-background px-4.5 py-2 font-display text-[10px] tracking-widest uppercase transition-all duration-300 relative group overflow-hidden"
            >
              <Cpu className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
              <span>// INIT_ENTRY</span>
              {/* Corner accent cuts */}
              <span className="absolute top-0 left-0 w-1 h-1 border-t border-l border-primary group-hover:border-background" />
              <span className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-primary group-hover:border-background" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-foreground hover:text-primary transition-colors border border-white/10 bg-card rounded-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="bg-[#0C0E12]/95 border border-primary/20 p-4 mt-3 space-y-1.5 rounded-none backdrop-blur-md">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`block px-4 py-2.5 font-display text-[10px] tracking-[0.2em] uppercase transition-all duration-200 ${
                        isActive
                          ? "text-[#050608] bg-primary font-bold border-l-2 border-primary"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                      }`}
                    >
                      <span className="font-mono text-[8px] mr-1.5">
                        {link.code}.
                      </span>
                      {link.name}
                    </Link>
                  );
                })}
                <Link
                  to="/register"
                  className="block bg-primary/10 border border-primary/30 text-primary py-2.5 text-center font-display text-[10px] tracking-widest uppercase hover:bg-primary hover:text-[#050608] transition-all duration-300"
                >
                  // INIT_ENTRY
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
