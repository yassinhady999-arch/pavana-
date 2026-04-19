import { PHONE_PRIMARY } from "@/data/menu";
import logo from "@/assets/pavana-logo.jpg";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="container flex flex-col items-center justify-between gap-3 text-center text-sm text-muted-foreground md:flex-row">
        <img src={logo} alt="بافانا" width={48} height={24} className="h-10 w-auto" />
        <div>© {new Date().getFullYear()} بافانا فرايد تشيكن. جميع الحقوق محفوظة.</div>
        <a href={`tel:${PHONE_PRIMARY}`} className="font-bold hover:text-primary">
          {PHONE_PRIMARY}
        </a>
      </div>
    </footer>
  );
};
