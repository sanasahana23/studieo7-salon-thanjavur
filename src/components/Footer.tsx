import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold gold-gradient-text mb-4">Studieo7</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Thanjavur's most trusted premium family salon & bridal studio. Where beauty meets excellence.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Services", path: "/services" },
                { label: "Bridal Packages", path: "/bridal-packages" },
                { label: "Keratin Treatment", path: "/keratin-treatment" },
                { label: "Gallery", path: "/gallery" },
                { label: "Contact", path: "/contact" },
              ].map(l => (
                <Link key={l.path} to={l.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l.label}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <div className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Shree Balaji Complex, Medical College Rd, Opp Balaji Nagar, Membalam, Thanjavur – 613007</span>
              </div>
              <a href="tel:+919047699990" className="flex gap-2 items-center hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                90476 99990
              </a>
              <div className="flex gap-2 items-center">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                10 AM – 8 PM (All Days)
              </div>
            </div>
          </div>

          {/* Booking */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Book Appointment</h4>
            <p className="text-sm text-muted-foreground mb-4">Ready for a transformation? Book your appointment via WhatsApp for the fastest response.</p>
            <a href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer">
              <button className="w-full bg-[hsl(142,70%,40%)] text-[hsl(0,0%,100%)] font-bold py-3 px-6 rounded-lg hover:bg-[hsl(142,70%,35%)] transition-all">
                💬 Book on WhatsApp
              </button>
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          © 2026 Studieo7 Thanjavur – All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
