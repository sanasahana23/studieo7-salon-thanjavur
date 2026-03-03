import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, AlertTriangle } from "lucide-react";
import bridalHero from "@/assets/bridal-hero.jpg";

const packages = [
  {
    name: "Silver",
    price: "₹9,999",
    features: ["HD Makeup", "Hair Styling", "Draping", "1 Trial Session", "Flower Setting"],
    popular: false,
  },
  {
    name: "Gold",
    price: "₹19,999",
    features: ["Airbrush Makeup", "Hair Styling", "Draping", "2 Trial Sessions", "Flower & Jewel Setting", "Pre-Bridal Facial", "Nail Art"],
    popular: true,
  },
  {
    name: "Platinum",
    price: "₹34,999",
    features: ["Premium Airbrush Makeup", "Advanced Styling", "Complete Draping", "3 Trial Sessions", "Full Jewel Setting", "3-Session Pre-Bridal Skincare", "Nail Art", "Groom Basic Package"],
    popular: false,
  },
];

const BridalPackages = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", weddingDate: "", package: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Studieo7, I'm interested in Bridal Packages.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nWedding Date: ${formData.weddingDate}\nPackage: ${formData.package || "Not decided"}`;
    window.open(`https://wa.me/919047699990?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={bridalHero} alt="Bridal makeup" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6">
            <AlertTriangle className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Limited Bridal Slots Per Month</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            Your Dream Wedding Look <span className="gold-gradient-text">Starts Here</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Trusted by 500+ brides in Thanjavur. Premium bridal makeup that makes your special day unforgettable.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Packages</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Choose Your <span className="gold-gradient-text">Perfect Package</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <div key={i} className={`glass-card-hover p-8 flex flex-col relative ${pkg.popular ? "border-primary/50 gold-glow" : ""}`}>
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 gold-gradient-bg text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="font-heading text-2xl font-bold text-center mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold text-center gold-gradient-text mb-6">{pkg.price}</p>
                <ul className="flex-1 space-y-3 mb-8">
                  {pkg.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={`https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20am%20interested%20in%20the%20${pkg.name}%20Bridal%20Package`} target="_blank" rel="noopener noreferrer">
                  <Button variant={pkg.popular ? "gold" : "gold-outline"} className="w-full">
                    Book {pkg.name} Package
                  </Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="section-padding bg-secondary/30" id="bridal-enquiry">
        <div className="container mx-auto max-w-xl">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-bold mb-3">Bridal <span className="gold-gradient-text">Enquiry</span></h2>
            <p className="text-muted-foreground">Fill in your details and we'll get back to you within 2 hours.</p>
          </div>
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
            <div>
              <Label htmlFor="name" className="text-sm text-foreground">Your Name</Label>
              <Input id="name" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} required placeholder="Enter your name" className="mt-1.5 bg-background border-border" maxLength={100} />
            </div>
            <div>
              <Label htmlFor="phone" className="text-sm text-foreground">Phone Number</Label>
              <Input id="phone" type="tel" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} required placeholder="Enter your phone number" className="mt-1.5 bg-background border-border" maxLength={15} />
            </div>
            <div>
              <Label htmlFor="date" className="text-sm text-foreground">Wedding Date</Label>
              <Input id="date" type="date" value={formData.weddingDate} onChange={e => setFormData(p => ({ ...p, weddingDate: e.target.value }))} required className="mt-1.5 bg-background border-border" />
            </div>
            <div>
              <Label htmlFor="pkg" className="text-sm text-foreground">Preferred Package</Label>
              <select id="pkg" value={formData.package} onChange={e => setFormData(p => ({ ...p, package: e.target.value }))} className="w-full mt-1.5 bg-background border border-border rounded-md h-10 px-3 text-sm text-foreground">
                <option value="">Select a package</option>
                <option value="Silver">Silver - ₹9,999</option>
                <option value="Gold">Gold - ₹19,999</option>
                <option value="Platinum">Platinum - ₹34,999</option>
              </select>
            </div>
            <Button type="submit" variant="gold" className="w-full" size="lg">
              Send Enquiry via WhatsApp
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default BridalPackages;
