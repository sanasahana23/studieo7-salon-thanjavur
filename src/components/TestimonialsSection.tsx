import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya M.", text: "Best bridal experience in Thanjavur! Sowmiya did my bridal makeup and I looked absolutely stunning. Every guest complimented my look. Highly recommend!", rating: 5 },
  { name: "Karthik R.", text: "I've been visiting Studieo7 for over a year. Sathish is an amazing stylist. The keratin treatment completely transformed my hair. Clean and premium salon.", rating: 5 },
  { name: "Deepa S.", text: "The whole family goes here. Madhu is so warm and caring. My kids love visiting. Best family salon in Thanjavur, no doubt!", rating: 5 },
  { name: "Anitha V.", text: "Got my reception makeup done here. The team is professional, punctual, and incredibly talented. Worth every penny for a premium experience.", rating: 5 },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Testimonials</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            Loved by <span className="gold-gradient-text">1,382+ Clients</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card-hover p-8">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-6 italic">"{t.text}"</p>
              <p className="font-heading font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">Verified Google Review</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
