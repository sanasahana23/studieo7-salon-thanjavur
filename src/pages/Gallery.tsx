import { Button } from "@/components/ui/button";
import heroBridal from "@/assets/hero-bridal.jpg";
import salonInterior from "@/assets/salon-interior.jpg";
import bridalHero from "@/assets/bridal-hero.jpg";

const images = [
  { src: heroBridal, alt: "Bridal makeup session at Studieo7", category: "Bridal" },
  { src: salonInterior, alt: "Premium salon interior", category: "Salon" },
  { src: bridalHero, alt: "Bridal close-up look", category: "Bridal" },
  { src: heroBridal, alt: "Professional bridal styling", category: "Bridal" },
  { src: salonInterior, alt: "Modern salon setup", category: "Salon" },
  { src: bridalHero, alt: "Wedding makeup artistry", category: "Bridal" },
];

const Gallery = () => {
  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Our Work</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              <span className="gold-gradient-text">Gallery</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A glimpse into the transformations and experiences at Studieo7.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <div key={i} className="relative group overflow-hidden rounded-xl aspect-[4/3]">
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <span className="text-xs text-primary font-semibold uppercase tracking-wider">{img.category}</span>
                    <p className="text-sm text-foreground mt-1">{img.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Follow us on Instagram for more!</p>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <Button variant="gold-outline" size="lg">Follow @studieo7</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
