import { Star, Award, Sparkles, Scissors } from "lucide-react";

const stats = [
  { icon: Star, label: "4.9 Google Rating", sub: "Verified" },
  { icon: Award, label: "1,382 Reviews", sub: "5-Star" },
  { icon: Sparkles, label: "Premium Bridal", sub: "Experts" },
  { icon: Scissors, label: "Keratin & Smoothing", sub: "Specialists" },
];

const TrustBar = () => {
  return (
    <section className="relative z-10 -mt-12 md:-mt-16">
      <div className="container mx-auto px-4">
        <div className="glass-card gold-glow grid grid-cols-2 md:grid-cols-4 divide-x divide-border/30">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-2 py-6 md:py-8 px-4 text-center">
              <stat.icon className="w-5 h-5 text-primary" />
              <span className="font-heading text-sm md:text-base font-semibold text-foreground">{stat.label}</span>
              <span className="text-xs text-muted-foreground">{stat.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
