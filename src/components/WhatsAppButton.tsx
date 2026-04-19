import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { buildWhatsAppLink } from "@/data/menu";

export const FloatingWhatsApp = () => {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order via WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-fire animate-pulse-glow transition-smooth hover:scale-110"
    >
      <WhatsAppIcon className="h-8 w-8" />
      <span className="sr-only">WhatsApp</span>
    </a>
  );
};
