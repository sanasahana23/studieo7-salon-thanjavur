import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Clock, Instagram, Send } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Studieo7!\n\nName: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`;
    window.open(`https://wa.me/919047699990?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Get in Touch</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
              Contact <span className="gold-gradient-text">Studieo7</span>
            </h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Info */}
            <div className="space-y-8">
              <div className="glass-card p-6 flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold mb-1">Address</h3>
                  <p className="text-sm text-muted-foreground">Shree Balaji Complex, Medical College Rd, Opp Balaji Nagar, Membalam, Thanjavur – 613007</p>
                  <a href="https://maps.google.com/?q=Studieo7+Family+Salon+Thanjavur" target="_blank" rel="noopener noreferrer">
                    <Button variant="gold-outline" size="sm" className="mt-3">Get Directions</Button>
                  </a>
                </div>
              </div>

              <div className="glass-card p-6 flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold mb-1">Phone</h3>
                  <a href="tel:+919047699990" className="text-muted-foreground hover:text-primary transition-colors">90476 99990</a>
                </div>
              </div>

              <div className="glass-card p-6 flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold mb-1">Working Hours</h3>
                  <p className="text-sm text-muted-foreground">10 AM – 8 PM (All Days)</p>
                </div>
              </div>

              {/* Map */}
              <div className="glass-card overflow-hidden rounded-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.0!2d79.13!3d10.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ2JzQ4LjAiTiA3OcKwMDcnNDguMCJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Studieo7 Location"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
                <h3 className="font-heading text-2xl font-bold mb-2">Quick <span className="gold-gradient-text">Enquiry</span></h3>
                <p className="text-sm text-muted-foreground mb-4">Send us a message and we'll reply within 30 minutes during working hours.</p>
                <div>
                  <Label htmlFor="name">Your Name</Label>
                  <Input id="name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Enter your name" className="mt-1.5 bg-background" maxLength={100} />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} required placeholder="Enter your phone number" className="mt-1.5 bg-background" maxLength={15} />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="What can we help you with?" className="mt-1.5 bg-background min-h-[120px]" maxLength={1000} />
                </div>
                <Button type="submit" variant="gold" className="w-full" size="lg">
                  <Send className="w-4 h-4" /> Send via WhatsApp
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground mb-3">Or book directly:</p>
                <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
                  <Button variant="whatsapp" size="lg" className="w-full">💬 Book on WhatsApp</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
