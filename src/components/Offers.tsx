import { Tag } from "lucide-react";

const offers = [
  {
    title: "وجبة عائلية 8",
    sub: "تكفي 4-5 أفراد. دجاج، رز، بطاطس، صوصات وكولا.",
    price: "475 ج.م",
    tag: "وفّر أكتر",
  },
  {
    title: "كومبو",
    sub: "بطاطس + علبة كولا — مرافق مظبوط لأي ساندويتش.",
    price: "45 ج.م",
    tag: "وجبة سريعة",
  },
  {
    title: "وجبة أطفال",
    sub: "ساندويتش أو ستربس + عصير + لعبة هدية.",
    price: "99 ج.م",
    tag: "للأطفال",
  },
];

export const Offers = () => {
  return (
    <section id="offers" className="relative overflow-hidden py-14 md:py-20">
      <div className="absolute inset-0 -z-10 bg-fire" />
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center text-primary-foreground">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1 text-xs font-extrabold text-secondary-foreground">
            <Tag className="h-3 w-3" />
            عروض ساخنة
          </div>
          <h2 className="text-3xl font-black md:text-5xl">
            عروض <span className="text-secondary">تكسر السوق</span>
          </h2>
          <p className="mt-3 text-base text-primary-foreground/95">
            باكدجات بأسعار مفيهاش منافسة — تكفي العيلة كلها.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {offers.map((o) => (
            <a
              key={o.title}
              href="#menu"
              className="block rounded-3xl bg-background p-5 text-center shadow-card-soft transition-smooth hover:-translate-y-1"
            >
              <div className="inline-block rounded-full bg-secondary px-3 py-1 text-[11px] font-extrabold text-secondary-foreground">
                {o.tag}
              </div>
              <h3 className="mt-3 text-2xl font-black">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{o.sub}</p>
              <div className="mt-3 text-3xl font-black text-primary">{o.price}</div>
              <div className="mt-4 inline-block w-full rounded-2xl bg-fire py-3 text-base font-extrabold text-primary-foreground shadow-fire">
                اطلب من المنيو ↓
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
