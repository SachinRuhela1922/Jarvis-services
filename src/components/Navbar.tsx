import { useState, useEffect } from "react";
import { Brain, Menu, X } from "lucide-react";
import { Button } from "@/components/Button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "https://jarvis-home-five.vercel.app/" },
    { name: "Services", href: "https://jarvis-services.vercel.app/" },
    { name: "Explore", href: "https://jarvis-edith.vercel.app/" },
  ];

  // Redirect function
  const redirectTo = (url: string) => {
    window.location.href = url;
    setIsMobileMenuOpen(false); // Close mobile menu
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-primary/20 shadow-neon"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Brain className="h-8 w-8 text-primary animate-pulse-glow" />
              <div className="absolute inset-0 blur-sm">
                <Brain className="h-8 w-8 text-primary opacity-50" />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-gradient">EDITH</span>
              <span className="text-xs bg-gradient-primary px-2 py-1 rounded-full text-primary-foreground font-medium glow-primary">
                v2.0
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => redirectTo(item.href)}
                  className="relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 group hover:text-primary"
                >
                  <span className="relative z-10">{item.name}</span>
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300 glow-cyan"></div>
                  <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 rounded-lg transition-colors duration-300"></div>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground hover:text-primary transition-colors p-2"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-primary/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => redirectTo(item.href)}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:text-primary hover:bg-muted/20 transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
