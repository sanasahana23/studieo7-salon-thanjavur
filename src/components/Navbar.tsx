import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Bridal", path: "/bridal-packages" },
  { label: "Keratin", path: "/keratin-treatment" },
  { label: "Gallery", path: "/gallery" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  return (
    <>
      {/* Top Call Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-sm py-1.5 text-center">
        <a href="tel:+919047699990" className="flex items-center justify-center gap-2 text-primary-foreground text-sm font-bold tracking-wide">
          <Phone className="w-3.5 h-3.5" />
          Call Now: 90476 99990
        </a>
      </div>

      {/* Main Nav */}
      <nav className={`fixed top-8 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? "bg-background/95 backdrop-blur-xl shadow-lg shadow-background/50" : "bg-transparent"}`}>
        <div className="container mx-auto flex items-center justify-between py-4 px-4">
          <Link to="/" className="flex flex-col">
            <span className="font-heading text-xl md:text-2xl font-bold gold-gradient-text">Studieo7</span>
            <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Family Salon & Bridal Studio</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide transition-colors duration-300 hover:text-primary ${location.pathname === link.path ? "text-primary font-semibold" : "text-foreground/70"}`}
              >
                {link.label}
              </Link>
            ))}
            <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="sm">Book Now</Button>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="lg:hidden text-foreground p-2">
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div className="lg:hidden bg-background/98 backdrop-blur-xl border-t border-border animate-fade-up">
            <div className="container mx-auto py-6 px-4 flex flex-col gap-4">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base py-2 border-b border-border/30 transition-colors ${location.pathname === link.path ? "text-primary font-semibold" : "text-foreground/70"}`}
                >
                  {link.label}
                </Link>
              ))}
              <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
                <Button variant="gold" className="w-full mt-2">Book Now</Button>
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
