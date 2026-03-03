import { Scissors, Sparkles, Heart, Hand, Crown, Flower2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const allServices = [
  {
    category: "Hair Services",
    icon: Scissors,
    items: [
      { name: "Haircut & Styling", desc: "Precision cuts and trending styles for men, women & kids", price: "From ₹299" },
      { name: "Keratin Treatment", desc: "Professional keratin for frizz-free, glossy hair that lasts months", price: "From ₹3,999" },
      { name: "Hair Smoothing", desc: "Advanced smoothing treatments for silky, manageable hair", price: "From ₹2,999" },
      { name: "Hair Coloring", desc: "Global coloring, highlights, balayage & fashion shades", price: "From ₹999" },
      { name: "Hair Spa", desc: "Deep conditioning and scalp rejuvenation treatments", price: "From ₹599" },
    ],
  },
  {
    category: "Bridal & Wedding",
    icon: Crown,
    items: [
      { name: "Bridal Makeup", desc: "Complete bridal transformation with HD/Airbrush makeup", price: "Premium Package" },
      { name: "Reception Makeup", desc: "Glamorous reception look with draping & styling", price: "Premium Package" },
      { name: "Engagement Makeup", desc: "Elegant look for your engagement ceremony", price: "From ₹4,999" },
      { name: "Groom Packages", desc: "Complete grooming package for the groom", price: "From ₹2,999" },
      { name: "Mehendi Makeup", desc: "Traditional & trendy looks for mehendi celebrations", price: "From ₹3,999" },
    ],
  },
  {
    category: "Skin & Facial",
    icon: Sparkles,
    items: [
      { name: "Advanced Facial", desc: "Deep cleansing, exfoliation & hydration facial treatments", price: "From ₹499" },
      { name: "Skin Brightening", desc: "Professional brightening treatments for radiant skin", price: "From ₹799" },
      { name: "Pre-Wedding Skincare", desc: "Multi-session skin prep program for brides", price: "Custom Package" },
      { name: "Anti-Aging Treatment", desc: "Targeted treatment to reduce fine lines & wrinkles", price: "From ₹999" },
      { name: "Clean-Up", desc: "Quick refresh clean-up for instant glow", price: "From ₹349" },
    ],
  },
  {
    category: "Grooming & Spa",
    icon: Hand,
    items: [
      { name: "Pedicure & Manicure", desc: "Luxurious hand and foot care with premium products", price: "From ₹199" },
      { name: "Threading & Waxing", desc: "Precise shaping and smooth hair removal", price: "From ₹49" },
      { name: "Body Polishing", desc: "Full body exfoliation for smooth, glowing skin", price: "From ₹1,499" },
      { name: "Relaxation Massage", desc: "Stress-relief body massage with aromatherapy", price: "From ₹999" },
    ],
  },
  {
    category: "Kids Special",
    icon: Flower2,
    items: [
      { name: "Kids Haircut", desc: "Fun, comfortable haircuts for boys and girls", price: "From ₹149" },
      { name: "Kids Party Styling", desc: "Special styling for birthdays and events", price: "From ₹499" },
    ],
  },
  {
    category: "Men's Grooming",
    icon: Heart,
    items: [
      { name: "Beard Styling", desc: "Professional beard shaping, trimming & grooming", price: "From ₹199" },
      { name: "Men's Facial", desc: "Deep cleansing facial designed for men's skin", price: "From ₹399" },
      { name: "Hair Color for Men", desc: "Natural-looking hair and beard coloring", price: "From ₹499" },
    ],
  },
];

const Services = () => {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="section-padding text-center bg-secondary/30">
        <div className="container mx-auto">
          <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Our Services</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            Premium Services for <span className="gold-gradient-text">Every Need</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From precision haircuts to luxurious bridal transformations — every service at Studieo7 is crafted for perfection.
          </p>
        </div>
      </section>

      {/* Services */}
      {allServices.map((cat, i) => (
        <section key={i} className={`section-padding ${i % 2 === 0 ? "" : "bg-secondary/20"}`}>
          <div className="container mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <cat.icon className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold">{cat.category}</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.items.map((item, j) => (
                <div key={j} className="glass-card-hover p-6 flex flex-col">
                  <h3 className="font-heading text-lg font-semibold mb-2">{item.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">{item.price}</span>
                    <a href={`https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20am%20interested%20in%20${encodeURIComponent(item.name)}`} target="_blank" rel="noopener noreferrer">
                      <Button variant="gold" size="sm">Book Now</Button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default Services;
