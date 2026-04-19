import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { menu, formatPrice, type MenuItem } from "@/data/menu";
import { AddToCartModal } from "@/components/AddToCartModal";

export const MenuSection = () => {
  const [active, setActive] = useState(menu[0].id);
  const [selected, setSelected] = useState<MenuItem | null>(null);

  return (
    <section id="menu" className="relative bg-muted py-14 md:py-20">
      <div className="container">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <div className="mb-3 inline-block rounded-full bg-primary px-4 py-1 text-xs font-extrabold text-primary-foreground">
            المنيو
          </div>
          <h2 className="text-3xl font-black md:text-5xl">
            مقرمش. <span className="text-fire">طري.</span> ميتقاومش.
          </h2>
          <p className="mt-3 text-muted-foreground">
            اختار اللي يعجبك واضغط "اطلب الآن" — هتضيفه على سلتك.
          </p>
        </div>

        {/* Category tabs */}
        <div className="mb-8 -mx-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-2 md:justify-center">
            {menu.map((cat) => {
              const isActive = active === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActive(cat.id);
                    document
                      .getElementById(`cat-${cat.id}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-extrabold transition-smooth ${
                    isActive
                      ? "bg-fire text-primary-foreground shadow-fire"
                      : "bg-background text-foreground hover:bg-secondary hover:text-secondary-foreground"
                  }`}
                >
                  <span className="ms-1.5">{cat.emoji}</span>
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-10">
          {menu.map((cat) => (
            <div
              key={cat.id}
              id={`cat-${cat.id}`}
              className="scroll-mt-28 rounded-3xl p-4 sm:p-6"
              style={{
                backgroundColor: `hsl(var(--cat-${cat.colorKey}-bg))`,
              }}
            >
              <div
                className="mb-5 flex items-end justify-between gap-4 border-b-2 pb-3"
                style={{ borderColor: `hsl(var(--cat-${cat.colorKey}-fg) / 0.25)` }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{cat.emoji}</span>
                  <h3
                    className="text-2xl font-black md:text-3xl"
                    style={{ color: `hsl(var(--cat-${cat.colorKey}-fg))` }}
                  >
                    {cat.title}
                  </h3>
                </div>
                <span className="text-xs font-bold text-muted-foreground">
                  {cat.items.length} صنف
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {cat.items.map((item) => (
                  <article
                    key={item.name}
                    className="group flex flex-col gap-3 rounded-2xl border-2 bg-card p-4 transition-smooth hover:-translate-y-0.5 hover:shadow-card-soft"
                    style={{
                      borderColor: `hsl(var(--cat-${cat.colorKey}-fg) / 0.2)`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-lg font-extrabold leading-tight">
                            {item.name}
                          </h4>
                          {item.badge && (
                            <span
                              className="rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                              style={{
                                backgroundColor: `hsl(var(--cat-${cat.colorKey}-fg))`,
                                color: `hsl(var(--cat-${cat.colorKey}-bg))`,
                              }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <div
                        className="shrink-0 rounded-xl px-3 py-1 text-base font-extrabold"
                        style={{
                          backgroundColor: `hsl(var(--cat-${cat.colorKey}-fg))`,
                          color: `hsl(var(--cat-${cat.colorKey}-bg))`,
                        }}
                      >
                        {formatPrice(item.price)}
                      </div>
                    </div>
                    <Button
                      variant="fire"
                      size="lg"
                      className="w-full"
                      onClick={() => setSelected(item)}
                    >
                      <Plus className="ms-1 h-5 w-5" />
                      اطلب الآن
                    </Button>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AddToCartModal
        item={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
};
