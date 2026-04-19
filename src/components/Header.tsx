import { useEffect, useState } from "react";
import { Menu, X, Phone, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE_PRIMARY } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import logo from "@/assets/pavana-logo.jpg";

const links = [
  { href: "#menu", label: "المنيو" },
  { href: "#offers", label: "العروض" },
  { href: "#about", label: "عن المطعم" },
  { href: "#contact", label: "تواصل" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-smooth ${
        scrolled ? "bg-background/95 backdrop-blur shadow-card-soft" : "bg-background/80 backdrop-blur"
      }`}
    >
      <div className="container flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="flex items-center gap-2">
          <img
            src={logo}
            alt="بافانا فرايد تشيكن"
            width={48}
            height={48}
            className="h-10 w-auto md:h-12"
          />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-base font-bold text-foreground/80 transition-smooth hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="hidden items-center gap-2 text-sm font-bold text-foreground hover:text-primary md:flex"
          >
            <Phone className="h-4 w-4" />
            {PHONE_PRIMARY}
          </a>
          <Button
            onClick={openCart}
            variant="fire"
            size="lg"
            className="relative"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="hidden sm:inline">السلة</span>
            {count > 0 && (
              <span className="absolute -top-1 -start-1 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-secondary px-1 text-xs font-extrabold text-secondary-foreground shadow-card-soft">
                {count}
              </span>
            )}
          </Button>
          <button
            className="rounded-md p-2 text-foreground md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="القائمة"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-bold text-foreground hover:bg-muted"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${PHONE_PRIMARY}`}
              className="flex items-center justify-center gap-2 rounded-md px-3 py-3 text-base font-bold text-primary"
            >
              <Phone className="h-4 w-4" />
              {PHONE_PRIMARY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
