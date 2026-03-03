import salonInterior from "@/assets/salon-interior.jpg";
import { Button } from "@/components/ui/button";
import { Award, Users, Sparkles, Shield } from "lucide-react";

const values = [
  { icon: Award, title: "Premium Quality", desc: "Every service meets the highest industry standards. We use only premium, internationally acclaimed products." },
  { icon: Users, title: "Personalized Care", desc: "Our talented team — Sowmiya, Sathish, Madhu and more — deliver warm, personalized attention to every client." },
  { icon: Sparkles, title: "Modern & Hygienic", desc: "Our interiors are designed to offer a clean, contemporary, and luxurious ambiance for your comfort." },
  { icon: Shield, title: "Trusted Brand", desc: "With 4.9★ Google rating and 1,382+ reviews, we are Thanjavur's most trusted salon brand." },
];

const About = () => {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={salonInterior} alt="Studieo7 interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Our Story</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            About <span className="gold-gradient-text">Studieo7</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Thanjavur's fastest-growing premium family salon & bridal studio — where beauty, trust, and excellence converge.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              Established in <strong className="text-foreground">December 2022</strong>, Studieo7 Family Salon and Bridal Studio was born from a vision to bring structured, premium salon experiences to Thanjavur. What started as a single branch has rapidly grown into a multi-branch salon brand that stands shoulder-to-shoulder with national chains like Green Trends and Toni & Guy.
            </p>
            <p>
              Our strength lies in our people. Customers don't just return for our services — they return for the warmth and expertise of our team. <strong className="text-foreground">Sowmiya</strong>, known for her bridal artistry, creates looks that make every bride feel like royalty. <strong className="text-foreground">Sathish</strong> brings precision and creativity to every haircut. <strong className="text-foreground">Madhu</strong> ensures every client feels at home from the moment they walk in.
            </p>
            <p>
              We believe that a salon experience should be transformative — not just for your appearance, but for your confidence. Every detail, from our modern interiors to our sanitized tools, is designed with your comfort and trust in mind.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Why Choose <span className="gold-gradient-text">Studieo7</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="glass-card-hover p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Experience the <span className="gold-gradient-text">Studieo7 Difference</span></h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">Book your appointment today and discover why 1,382+ clients trust us with their beauty.</p>
        <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
          <Button variant="gold" size="xl">Book Your Appointment</Button>
        </a>
      </section>
    </div>
  );
};

export default About;
