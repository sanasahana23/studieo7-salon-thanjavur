import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
  return (
    <>
      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,40%)] flex items-center justify-center shadow-lg shadow-[hsl(142,70%,40%)/0.3] hover:scale-110 transition-transform animate-float"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-[hsl(0,0%,100%)]" />
      </a>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background/95 backdrop-blur-xl border-t border-border py-3 px-4 flex gap-3">
        <a href="tel:+919047699990" className="flex-1 bg-secondary text-foreground font-bold py-3 rounded-lg text-center text-sm transition-colors hover:bg-secondary/80">
          📞 Call Now
        </a>
        <a
          href="https://wa.me/919047699990?text=Hi%20Studieo7%2C%20I%20would%20like%20to%20book%20an%20appointment"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-[hsl(142,70%,40%)] text-[hsl(0,0%,100%)] font-bold py-3 rounded-lg text-center text-sm"
        >
          💬 WhatsApp
        </a>
      </div>
    </>
  );
};

export default FloatingWhatsApp;
