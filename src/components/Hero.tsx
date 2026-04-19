import { Button } from "@/components/ui/button";
import { Flame, Utensils, ChevronDown } from "lucide-react";
import logo from "@/assets/pavana-logo.jpg";
import banner from "@/assets/pavana-banner.jpg";

export const Hero = () => {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden pt-24 md:min-h-[90vh] md:pt-28"
    >
      <img
        src={banner}
        alt="بافانا فرايد تشيكن - دجاج مقرمش وطازج"
        width={1920}
        height={1080}
        loading="eager"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />

      <div className="container relative z-10 flex flex-col items-center gap-6 pb-16 pt-6 text-center md:pb-24 md:pt-10">
        <div className="animate-fade-up rounded-3xl bg-background/95 p-5 shadow-fire backdrop-blur">
          <img
            src={logo}
            alt="بافانا فرايد تشيكن"
            width={400}
            height={200}
            className="h-24 w-auto md:h-32"
          />
        </div>

        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-extrabold text-secondary-foreground shadow-card-soft">
          <Flame className="h-4 w-4" />
          مقرمش وطازج كل يوم
        </div>

        <h1 className="animate-fade-up max-w-3xl text-4xl font-black leading-tight text-primary-foreground sm:text-5xl md:text-6xl">
          أحلى دجاج مقرمش
          <br />
          <span className="text-secondary drop-shadow-[0_4px_0_hsl(0_84%_30%)]">
            في الإسكندرية
          </span>{" "}
          🍗🔥
        </h1>

        <p className="animate-fade-up max-w-xl text-base font-medium text-primary-foreground/95 md:text-lg">
          مقرمش من بَرّه. طري من جوّه. متحضر طازة لحظة الطلب — ووصل لباب البيت.
        </p>

        <div className="animate-fade-up flex w-full flex-col items-stretch gap-3 sm:max-w-md sm:flex-row">
          <Button asChild variant="yellow" size="xl" className="flex-1">
            <a href="#menu">
              <Utensils className="ms-1 h-5 w-5" />
              شوف المنيو
            </a>
          </Button>
          <Button
            asChild
            variant="default"
            size="xl"
            className="flex-1 bg-background text-foreground hover:bg-background/90"
          >
            <a href="#menu">
              ابدأ طلبك دلوقتي
              <ChevronDown className="ms-1 h-5 w-5" />
            </a>
          </Button>
        </div>

        <div className="animate-fade-up mt-4 flex flex-wrap items-center justify-center gap-5 text-primary-foreground">
          <Stat value="+50" label="صنف على المنيو" />
          <Divider />
          <Stat value="15د" label="متوسط التحضير" />
          <Divider />
          <Stat value="4.9★" label="تقييم العملاء" />
        </div>
      </div>
    </section>
  );
};

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="text-2xl font-extrabold text-secondary">{value}</div>
    <div className="text-xs font-bold">{label}</div>
  </div>
);

const Divider = () => <div className="h-8 w-px bg-primary-foreground/30" />;
