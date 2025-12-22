import { Link, useLocation } from "wouter";
import { DollarSign, Menu, X, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setIsDark(!isDark);
  };

  return (
    <nav className="sticky top-0 z-50 bg-black border-b-4 border-[#FFFF00]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/">
            <span 
              className="flex items-center gap-2 text-[#FFFF00] font-black text-xl uppercase tracking-tight cursor-pointer"
              data-testid="link-home"
            >
              <DollarSign className="w-6 h-6" />
              GOT A DOLLAR G
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/">
              <span 
                className={`text-white hover:text-[#FFFF00] font-bold uppercase text-sm tracking-wide cursor-pointer transition-colors ${location === "/" ? "text-[#FFFF00] underline underline-offset-4" : ""}`}
                data-testid="link-nav-home"
              >
                Home
              </span>
            </Link>
            <Link href="/terms">
              <span 
                className={`text-white hover:text-[#FFFF00] font-bold uppercase text-sm tracking-wide cursor-pointer transition-colors ${location === "/terms" ? "text-[#FFFF00] underline underline-offset-4" : ""}`}
                data-testid="link-nav-terms"
              >
                Terms
              </span>
            </Link>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              className="text-white hover:text-[#FFFF00] hover:bg-transparent"
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              className="text-white hover:text-[#FFFF00] hover:bg-transparent"
              data-testid="button-theme-toggle-mobile"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-[#FFFF00] hover:bg-transparent"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black border-t-4 border-[#FFFF00]">
          <div className="flex flex-col px-4 py-4 gap-4">
            <Link href="/">
              <span 
                className={`text-white hover:text-[#FFFF00] font-bold uppercase text-sm tracking-wide cursor-pointer block py-2 ${location === "/" ? "text-[#FFFF00]" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-home"
              >
                Home
              </span>
            </Link>
            <Link href="/terms">
              <span 
                className={`text-white hover:text-[#FFFF00] font-bold uppercase text-sm tracking-wide cursor-pointer block py-2 ${location === "/terms" ? "text-[#FFFF00]" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-terms"
              >
                Terms
              </span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
