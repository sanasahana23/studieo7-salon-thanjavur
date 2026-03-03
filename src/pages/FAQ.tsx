import { useState } from "react";
import { Button } from "@/components/ui/button";

const faqData = [
  { category: "General", items: [
    { q: "Where is Studieo7 located?", a: "We are located at Shree Balaji Complex, Medical College Rd, Opp Balaji Nagar, Membalam, Thanjavur – 613007." },
    { q: "What are your working hours?", a: "We are open from 10 AM to 8 PM, all days of the week." },
    { q: "Do I need to book an appointment?", a: "Walk-ins are welcome, but we recommend booking via WhatsApp to avoid wait times, especially on weekends." },
    { q: "Do you have parking available?", a: "Yes, convenient parking is available near our salon." },
  ]},
  { category: "Bridal Services", items: [
    { q: "How far in advance should I book bridal services?", a: "We recommend booking at least 1-2 months before your wedding date. During peak wedding season, earlier booking is advised as we have limited slots." },
    { q: "Do you offer bridal trial sessions?", a: "Yes! All our bridal packages include trial sessions so you can finalize your look before the big day." },
    { q: "Do you travel to the venue for bridal makeup?", a: "Yes, we offer on-location bridal makeup services. Contact us for pricing and availability." },
  ]},
  { category: "Hair Treatments", items: [
    { q: "How long does keratin treatment last?", a: "Our keratin treatments last 3-6 months with proper maintenance and the right aftercare products." },
    { q: "Is keratin treatment safe for all hair types?", a: "Yes, we use premium formulations suitable for all hair types. Our specialists will assess your hair and recommend the best option." },
    { q: "What is the difference between keratin and smoothing?", a: "Keratin treatment reduces frizz while maintaining some volume. Smoothing provides a straighter, sleeker finish. Our team will help you choose." },
  ]},
  { category: "Pricing & Payments", items: [
    { q: "What payment methods do you accept?", a: "We accept cash, UPI, all major debit/credit cards, and digital wallets." },
    { q: "Do you offer any loyalty programs?", a: "Yes! Ask about our loyalty card program for exclusive discounts and offers on repeat visits." },
  ]},
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<string | null>(null);

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-3">FAQ</p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked <span className="gold-gradient-text">Questions</span>
            </h1>
          </div>

          {faqData.map((cat, ci) => (
            <div key={ci} className="mb-10">
              <h2 className="font-heading text-xl font-semibold mb-4 text-primary">{cat.category}</h2>
              <div className="space-y-3">
                {cat.items.map((faq, fi) => {
                  const key = `${ci}-${fi}`;
                  return (
                    <div key={key} className="glass-card overflow-hidden">
                      <button onClick={() => setOpenIdx(openIdx === key ? null : key)} className="w-full flex items-center justify-between p-5 text-left">
                        <span className="font-semibold text-foreground pr-4">{faq.q}</span>
                        <span className="text-primary text-xl shrink-0">{openIdx === key ? "−" : "+"}</span>
                      </button>
                      {openIdx === key && (
                        <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20have%20a%20question" target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="lg">Ask Us on WhatsApp</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
