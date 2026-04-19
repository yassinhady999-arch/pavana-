import { Phone, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ADDRESS_AR, PHONE_LANDLINE, PHONE_PRIMARY, buildWhatsAppLink } from "@/data/menu";

export const Contact = () => {
  const mapsQuery = encodeURIComponent("Pavana Fried Chicken Sidi Bishr Mohamed Naguib Alexandria");
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <section id="contact" className="bg-background py-14 md:py-20">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 inline-block rounded-full bg-primary px-4 py-1 text-xs font-extrabold text-primary-foreground">
            تواصل معنا
          </div>
          <h2 className="text-3xl font-black md:text-5xl">
            <span className="text-fire">اتصل</span> · واتساب · موقعنا
          </h2>
          <p className="mt-3 text-muted-foreground">{ADDRESS_AR}</p>
        </div>

        {/* Big mobile-first action buttons */}
        <div className="mx-auto grid max-w-2xl gap-3">
          <ActionButton
            href={`tel:${PHONE_PRIMARY}`}
            icon={<Phone className="h-6 w-6" />}
            title="اتصل الآن"
            subtitle={PHONE_PRIMARY}
            className="bg-fire text-primary-foreground shadow-fire"
          />
          <ActionButton
            href={buildWhatsAppLink()}
            external
            icon={<WhatsAppIcon className="h-6 w-6" />}
            title="اطلب عبر واتساب"
            subtitle="رد فوري على طلبك"
            className="bg-whatsapp text-whatsapp-foreground shadow-card-soft"
          />
          <ActionButton
            href={mapsLink}
            external
            icon={<MapPin className="h-6 w-6" />}
            title="الموقع على الخريطة"
            subtitle="سيدي بشر — الإسكندرية"
            className="bg-secondary text-secondary-foreground shadow-card-soft"
          />
          <ActionButton
            href={`tel:${PHONE_LANDLINE}`}
            icon={<Phone className="h-6 w-6" />}
            title="الخط الأرضي"
            subtitle={PHONE_LANDLINE}
            className="bg-card text-foreground border-2 border-border"
          />
        </div>

        <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-3xl border-2 border-border shadow-card-soft">
          <iframe
            title="موقع بافانا فرايد تشيكن"
            src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            className="h-[300px] w-full md:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

type ActionButtonProps = {
  href: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  className?: string;
  external?: boolean;
};

const ActionButton = ({ href, icon, title, subtitle, className = "", external }: ActionButtonProps) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className={`flex items-center gap-4 rounded-2xl p-5 text-start transition-smooth hover:-translate-y-0.5 ${className}`}
  >
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-background/20 backdrop-blur">
      {icon}
    </div>
    <div className="min-w-0 flex-1">
      <div className="text-lg font-extrabold leading-tight">{title}</div>
      <div className="truncate text-sm opacity-90">{subtitle}</div>
    </div>
    <div className="text-2xl opacity-70">←</div>
  </a>
);
