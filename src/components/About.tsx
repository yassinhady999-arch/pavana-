import { Flame, Clock, Award, Heart } from "lucide-react";

const features = [
  { icon: Flame, title: "دايمًا مقرمش", desc: "تتبيلة يدوية وقلي ذهبي مظبوط على آخر دقيقة." },
  { icon: Clock, title: "خدمة سريعة", desc: "وجبتك تخرج طازة وسخنة في وقت قياسي." },
  { icon: Award, title: "خامة ممتازة", desc: "دجاج طازج وزيت نضيف ومكوّنات أصلية بس." },
  { icon: Heart, title: "بحب وشغف", desc: "وصفات بيتي بتخلّيك ترجع تطلب تاني وتالت." },
];

export const About = () => {
  return (
    <section id="about" className="bg-background py-14 md:py-20">
      <div className="container">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-3 inline-block rounded-full bg-secondary px-4 py-1 text-xs font-extrabold text-secondary-foreground">
            عن المطعم
          </div>
          <h2 className="text-3xl font-black md:text-5xl">
            ليه <span className="text-fire">بافانا</span> مختلف؟
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            بدأنا بافانا بهدف واحد: نقدّم أكتر دجاج مقرمش وطري في إسكندرية.
            كل قطعة بتتتبّل يدوي وبتتقلي على لحظتها — عشان كل قضمة تخلّيك تشتهي اللي بعدها.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border-2 border-border bg-card p-5 text-center transition-smooth hover:-translate-y-1 hover:border-primary hover:shadow-card-soft"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-fire shadow-fire">
                <f.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-extrabold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
