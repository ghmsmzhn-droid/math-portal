/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — نصائح التفوق قصيرة وعملية،
 * تظهر في بطاقات مريحة حتى تدعم المذاكرة بدل أن تتحول إلى مقالات طويلة.
 */
import { Clock3, Lightbulb, ListChecks, Target } from "lucide-react";

const tips = [
  { title: "رتب أول خطوة", text: "عند رؤية مسألة طويلة، لا تبحث عن الإجابة مباشرة. اكتب المعطيات والمطلوب أولًا.", icon: ListChecks },
  { title: "راجع بوقت قصير منتظم", text: "المراجعة اليومية المركزة لوقت قصير تثبت الفكرة أكثر من جلسة طويلة متقطعة.", icon: Clock3 },
  { title: "افهم الخطأ", text: "بعد كل تدريب، راجع سبب الخطأ وحدد الخطوة التي تحتاج إلى إعادة، بدل حل أسئلة كثيرة عشوائيًا.", icon: Lightbulb },
  { title: "حدد هدفًا واضحًا", text: "اجعل لكل جلسة مذاكرة هدفًا صغيرًا مثل فهم درس أو تدريب على نوع واحد من المسائل.", icon: Target },
];

export default function ExcellencePage() {
  return (
    <div className="page-shell">
      <section className="container pt-10 sm:pt-14">
        <p className="eyebrow">ركن التفوق</p>
        <h1 className="mt-2 font-kufi text-2xl font-bold leading-relaxed text-[#243447] sm:text-3xl">نصائح وإرشادات للمذاكرة بثقة.</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#667085]">أفكار بسيطة تساعدك على تنظيم الوقت وفهم المسائل والتعامل مع الاختبارات بهدوء.</p>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {tips.map((tip) => {
            const Icon = tip.icon;
            return <article key={tip.title} className="rounded-2xl border border-[#e8e5de] bg-white p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff0e1] text-[#d96713]"><Icon size={21} /></span><h2 className="mt-5 font-kufi text-base font-bold text-[#243447]">{tip.title}</h2><p className="mt-2 text-sm leading-7 text-[#667085]">{tip.text}</p></article>;
          })}
        </div>
      </section>
    </div>
  );
}
