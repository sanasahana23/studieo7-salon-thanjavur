import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const Booking = () => {
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", time: "", notes: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Studieo7, I'd like to book an appointment.\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nPreferred Date: ${form.date}\nPreferred Time: ${form.time}\nNotes: ${form.notes || "None"}`;
    window.open(`https://wa.me/919047699990?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="container mx-auto max-w-xl">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">Appointment</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Book Your <span className="gold-gradient-text">Visit</span>
            </h1>
            <p className="text-muted-foreground">Fill in the details below and we'll confirm your appointment via WhatsApp.</p>
          </div>

          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
            <div>
              <Label htmlFor="name">Your Name</Label>
              <Input id="name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Enter your name" className="mt-1.5 bg-background" maxLength={100} />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} required placeholder="Enter your phone number" className="mt-1.5 bg-background" maxLength={15} />
            </div>
            <div>
              <Label htmlFor="service">Service</Label>
              <select id="service" value={form.service} onChange={e => setForm(p => ({ ...p, service: e.target.value }))} required className="w-full mt-1.5 bg-background border border-border rounded-md h-10 px-3 text-sm text-foreground">
                <option value="">Select a service</option>
                <option value="Haircut & Styling">Haircut & Styling</option>
                <option value="Bridal Makeup">Bridal Makeup</option>
                <option value="Keratin Treatment">Keratin Treatment</option>
                <option value="Hair Coloring">Hair Coloring</option>
                <option value="Facial">Facial</option>
                <option value="Pedicure/Manicure">Pedicure/Manicure</option>
                <option value="Hair Smoothing">Hair Smoothing</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="date">Preferred Date</Label>
                <Input id="date" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} required className="mt-1.5 bg-background" />
              </div>
              <div>
                <Label htmlFor="time">Preferred Time</Label>
                <Input id="time" type="time" value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} className="mt-1.5 bg-background" />
              </div>
            </div>
            <div>
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea id="notes" value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Any special requests?" className="mt-1.5 bg-background" maxLength={500} />
            </div>
            <Button type="submit" variant="gold" className="w-full" size="lg">
              Confirm Booking via WhatsApp
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Booking;
