import { Button } from "@/components/ui/button";
import salonInterior from "@/assets/salon-interior.jpg";

const AboutSection = () => {
  return (
    <section className="section-padding" id="about">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img src={salonInterior} alt="Studieo7 salon interior" className="w-full aspect-[4/3] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 glass-card px-6 py-4 gold-glow">
              <p className="font-heading text-2xl font-bold text-primary">Since 2022</p>
              <p className="text-xs text-muted-foreground">Multi-Branch Brand</p>
            </div>
          </div>

          <div>
            <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">About Studieo7</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Where <span className="gold-gradient-text">Beauty</span> Meets Excellence
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Established in December 2022, Studieo7 has rapidly grown into Thanjavur's most trusted multi-branch premium salon brand. We compete with leading chain salons like Green Trends and Toni & Guy — delivering the same caliber of structured service quality with a deeply personalized touch.
              </p>
              <p>
                Our customers consistently praise our talented team — from Sowmiya's meticulous bridal artistry to Sathish's precision haircuts and Madhu's warm, welcoming care. Every visit is designed to feel like a luxury experience.
              </p>
              <p>
                With clean, hygienic, modern interiors and a team obsessed with perfection, Studieo7 is the go-to destination for brides, families, and professionals who demand the best.
              </p>
            </div>
            <a href="/about">
              <Button variant="gold-outline" size="lg" className="mt-8">
                Learn More About Us
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
