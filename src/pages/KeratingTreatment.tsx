import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Droplets, Clock, Shield, Sparkles } from "lucide-react";
import { useState } from "react";

const benefits = [
  { icon: Droplets, title: "Frizz-Free Hair", desc: "Eliminates frizz for smooth, manageable hair in all weather conditions." },
  { icon: Clock, title: "Long-Lasting", desc: "Results last 3-6 months with proper maintenance and care." },
  { icon: Shield, title: "Safe & Professional", desc: "We use premium keratin formulations safe for all hair types." },
  { icon: Sparkles, title: "Instant Shine", desc: "Get glossy, salon-finish hair from the very first treatment." },
];

const faqs = [
  { q: "How long does the treatment take?", a: "The keratin treatment typically takes 2-3 hours depending on your hair length and thickness." },
  { q: "How long do results last?", a: "With proper care, results last 3-6 months. We provide a complete aftercare guide." },
  { q: "Is it safe for colored hair?", a: "Yes! Our keratin treatments work beautifully on colored and chemically treated hair." },
  { q: "Can I wash my hair after treatment?", a: "We recommend waiting 48-72 hours after the treatment before your first wash for best results." },
];

const KeratingTreatment = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="section-padding text-center bg-secondary/30">
        <div className="container mx-auto">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6">
            <span className="text-sm font-semibold text-primary">🔥 Limited Time: Free Consultation</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            Frizz-Free, Smooth, Glossy Hair <span className="gold-gradient-text">That Lasts</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            Professional keratin and smoothing treatments by certified specialists. Transform your hair with Thanjavur's most trusted salon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20am%20interested%20in%20Keratin%20Treatment" target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="xl">Book Free Consultation</Button>
            </a>
            <a href="tel:+919047699990">
              <Button variant="gold-outline" size="xl">📞 Call Now</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Why Choose Our <span className="gold-gradient-text">Keratin Treatment</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="glass-card-hover p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <b.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-3">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Treatment <span className="gold-gradient-text">Options</span></h2>
          </div>
          <div className="space-y-4">
            {[
              { name: "Express Keratin", duration: "1.5 hours", price: "₹3,999", desc: "Quick keratin boost for mild frizz" },
              { name: "Full Keratin Treatment", duration: "2-3 hours", price: "₹6,999", desc: "Complete keratin treatment for lasting results" },
              { name: "Premium Smoothing", duration: "3-4 hours", price: "₹9,999", desc: "Advanced smoothing with premium products" },
            ].map((t, i) => (
              <div key={i} className="glass-card-hover p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading text-lg font-semibold">{t.name}</h3>
                  <p className="text-sm text-muted-foreground">{t.desc} • {t.duration}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xl font-bold gold-gradient-text">{t.price}</span>
                  <a href={`https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20am%20interested%20in%20${encodeURIComponent(t.name)}`} target="_blank" rel="noopener noreferrer">
                    <Button variant="gold" size="sm">Book</Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold">Frequently Asked <span className="gold-gradient-text">Questions</span></h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-semibold text-foreground">{faq.q}</span>
                  <span className="text-primary text-xl">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default KeratingTreatment;
