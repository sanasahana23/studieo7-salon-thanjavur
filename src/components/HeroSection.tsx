import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import heroBridal from "@/assets/hero-bridal.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG Image */}
      <div className="absolute inset-0">
        <img src={heroBridal} alt="Studieo7 Bridal Studio" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      <div className="relative container mx-auto px-4 py-32 md:py-40">
        <div className="max-w-2xl">
          {/* Trust Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 glass-card px-4 py-2 mb-8">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-semibold text-primary">4.9</span>
            <span className="text-sm text-muted-foreground">Google Rating • 1,382 Reviews</span>
          </div>

          <h1 className="animate-fade-up-delay-1 font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
            Thanjavur's Most Trusted{" "}
            <span className="gold-gradient-text">Premium Family Salon</span>
          </h1>

          <p className="animate-fade-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-lg mb-10 leading-relaxed">
            1,382+ 5-Star Reviews • Bridal & Keratin Specialists • Luxury Experience for the Entire Family
          </p>

          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4">
            <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
              <Button variant="whatsapp" size="xl">
                💬 Book on WhatsApp Now
              </Button>
            </a>
            <a href="/bridal-packages">
              <Button variant="gold-outline" size="xl">
                View Bridal Packages
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
