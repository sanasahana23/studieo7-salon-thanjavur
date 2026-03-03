import { Button } from "@/components/ui/button";
import bridalHero from "@/assets/bridal-hero.jpg";

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={bridalHero} alt="Bridal makeup" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      </div>
      <div className="relative container mx-auto px-4 text-center">
        <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4">Ready for Your Transformation?</p>
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto leading-tight">
          Book Your <span className="gold-gradient-text">Premium Experience</span> Today
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Limited bridal slots available. Don't wait — secure your wedding date with Thanjavur's most trusted salon.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
            <Button variant="whatsapp" size="xl">💬 Book on WhatsApp</Button>
          </a>
          <a href="tel:+919047699990">
            <Button variant="gold-outline" size="xl">📞 Call Now</Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
