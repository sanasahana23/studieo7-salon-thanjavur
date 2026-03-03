import { Scissors, Sparkles, Heart, Hand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const categories = [
  {
    icon: Scissors,
    title: "Hair Services",
    services: ["Haircut & Styling", "Keratin Treatment", "Smoothing", "Hair Coloring"],
    cta: "From ₹299",
  },
  {
    icon: Heart,
    title: "Bridal & Wedding",
    services: ["Bridal Makeup", "Reception Makeup", "Groom Packages", "Wedding Facial"],
    cta: "Premium Packages",
  },
  {
    icon: Sparkles,
    title: "Skin & Facial",
    services: ["Advanced Facials", "Skin Brightening", "Pre-Wedding Skincare", "Clean-Up"],
    cta: "From ₹499",
  },
  {
    icon: Hand,
    title: "Grooming & Spa",
    services: ["Pedicure & Manicure", "Threading", "Relaxation Services", "Body Polishing"],
    cta: "From ₹199",
  },
];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Our Services</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            Crafted for <span className="gold-gradient-text">Perfection</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div key={i} className="glass-card-hover p-6 md:p-8 flex flex-col group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <cat.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-4">{cat.title}</h3>
              <ul className="flex-1 space-y-2.5 mb-6">
                {cat.services.map((s, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-primary font-semibold mb-3">{cat.cta}</p>
              <div className="flex gap-2">
                <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20am%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button variant="gold" size="sm" className="w-full text-xs">Book Now</Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="gold-outline" size="lg">View All Services</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
