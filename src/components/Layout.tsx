import { ReactNode, forwardRef } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { CyberBackground } from "./CyberBackground";
import { CustomCursor } from "./CustomCursor";

interface LayoutProps {
  children: ReactNode;
}

const Layout = forwardRef<HTMLDivElement, LayoutProps>(({ children }, ref) => {
  return (
    <div ref={ref} className="min-h-screen flex flex-col relative text-foreground selection:bg-primary/30 overflow-x-hidden selection:text-white">
      {/* Custom Tactical Cursor */}
      <CustomCursor />

      {/* Immersive CRT/Scanline Overlay */}
      <div className="scanline-overlay" />
      
      {/* Responsive interactive space constellation canvas */}
      <CyberBackground />
      
      {/* Site Frame / Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
});

Layout.displayName = "Layout";

export default Layout;
