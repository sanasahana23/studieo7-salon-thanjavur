import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const allTestimonials = [
  { name: "Priya M.", text: "Best bridal experience in Thanjavur! Sowmiya did my bridal makeup and I looked absolutely stunning. Every guest complimented my look. The attention to detail was incredible.", rating: 5, service: "Bridal Makeup" },
  { name: "Karthik R.", text: "I've been visiting Studieo7 for over a year. Sathish is an amazing stylist who understands exactly what you want. The keratin treatment completely transformed my hair.", rating: 5, service: "Keratin Treatment" },
  { name: "Deepa S.", text: "The whole family goes here. Madhu is so warm and caring. My kids love visiting. Best family salon in Thanjavur, no doubt!", rating: 5, service: "Family Services" },
  { name: "Anitha V.", text: "Got my reception makeup done here. The team is professional, punctual, and incredibly talented. Worth every penny for a premium experience.", rating: 5, service: "Reception Makeup" },
  { name: "Ravi K.", text: "Finally found a salon in Thanjavur that matches the quality of Chennai salons. Clean, modern, and the staff really knows their craft.", rating: 5, service: "Haircut & Styling" },
  { name: "Meena L.", text: "My pre-wedding skincare journey at Studieo7 was amazing. 6 sessions and my skin was glowing on my wedding day. Cannot thank the team enough!", rating: 5, service: "Pre-Wedding Skincare" },
  { name: "Arun P.", text: "The groom package was perfect. Professional grooming, facial, and styling — all in one place. My wife was impressed!", rating: 5, service: "Groom Package" },
  { name: "Lakshmi T.", text: "I got hair smoothing done here and the results are incredible. It's been 4 months and my hair is still silky smooth. Highly recommend!", rating: 5, service: "Hair Smoothing" },
];

const Testimonials = () => {
  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Client Love</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              <span className="gold-gradient-text">1,382+ Happy Clients</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Don't just take our word for it. Here's what our clients say about their Studieo7 experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {allTestimonials.map((t, i) => (
              <div key={i} className="glass-card-hover p-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                    ))}
                  </div>
                  <span className="text-xs text-primary font-semibold">{t.service}</span>
                </div>
                <p className="text-foreground/80 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <p className="font-heading font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">Verified Google Review</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-4">Join 1,382+ happy clients</p>
            <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="xl">Book Your Experience</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
