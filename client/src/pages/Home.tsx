/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — الرئيسية توجه الطالب إلى صفه أولًا،
 * ثم تمنحه نصيحة عملية وآخر الشروحات من دون تحويل الصفحة إلى فهرس مزدحم.
 */
import { ArrowLeft, ArrowUpLeft, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { grades, lessons } from "@/data/site";
import { LessonCard } from "@/components/LessonCard";

export default function Home() {
  return (
    <div className="page-shell">
      <section className="container pt-7 sm:pt-10">
        <div className="hero-panel relative isolate overflow-hidden rounded-[28px] border border-[#e8e5de] bg-white">
          <div className="grid min-h-[440px] items-stretch lg:grid-cols-[0.98fr_1.02fr]">
            <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="eyebrow">بوابة مرتبة للمرحلة الثانوية</p>
              <h1 className="mt-4 max-w-xl font-kufi text-3xl font-bold leading-[1.75] tracking-[-0.045em] text-[#243447] sm:text-4xl">تعلّم الرياضيات بخطوات أوضح.</h1>
              <p className="mt-4 max-w-xl text-[15px] leading-8 text-[#667085] sm:text-base">شروحات وملخصات واختبارات وألعاب تعليمية، مرتبة بحسب صفك الدراسي حتى تصل إلى ما تحتاجه بلا تشتت.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#grades" className="inline-flex items-center gap-2 rounded-xl bg-[#243447] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_20px_rgba(36,52,71,0.16)] transition hover:bg-[#344762] active:scale-[0.97]">اختر صفك الدراسي <ArrowLeft size={17} /></a>
                <Link href="/about" className="inline-flex items-center gap-2 rounded-xl border border-[#d9dee4] bg-white px-5 py-3.5 text-sm font-bold text-[#344054] transition hover:border-[#bfc7d0] active:scale-[0.97]">تعرف إلى المدونة</Link>
              </div>
              <p className="mt-6 text-xs leading-6 text-[#7b8494]">ابدأ بالصف، ثم اختر الخدمة: ملخصات أو اختبارات أو ألعاب تفاعلية.</p>
            </div>
            <div className="relative min-h-[230px] overflow-hidden bg-[#f3f0eb] lg:min-h-full">
              <img className="h-full w-full object-cover object-right" src={`${import.meta.env.BASE_URL}assets/math-gateway-hero.svg`} alt="أدوات دراسة هندسية هادئة" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/25 lg:bg-gradient-to-r" />
            </div>
          </div>
        </div>
      </section>

      <section id="grades" className="container mt-14 scroll-mt-8">
        <div className="notebook-heading max-w-2xl">
          <span className="index-stub">01</span>
          <p className="eyebrow">المدخل الأساسي</p>
          <h2 className="section-title">اختر صفك الدراسي</h2>
          <p className="mt-3 text-[15px] leading-7 text-[#667085]">كل صف له صفحة مستقلة وخدمات واضحة، حتى ينتقل الطالب من الدرس إلى المورد المناسب بسهولة.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {grades.map((grade) => {
            const Icon = grade.icon;
            return (
              <Link key={grade.id} href={`/grade/${grade.id}`} className="grade-card group relative isolate overflow-hidden rounded-2xl border border-[#e8e5de] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(36,52,71,0.09)]">
                <img src={grade.image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.20] transition duration-300 group-hover:scale-105 group-hover:opacity-[0.28]" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-l from-white via-white/95 to-white/70" />
                <span className={`grid h-12 w-12 place-items-center rounded-xl ${grade.accent === "blue" ? "bg-[#eaf3fb] text-[#2f6f95]" : grade.accent === "sage" ? "bg-[#edf5ef] text-[#497956]" : "bg-[#f3edf8] text-[#735484]"}`}><Icon size={23} /></span>
                <h3 className="mt-6 font-kufi text-base font-bold text-[#243447]">{grade.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-[#667085]">{grade.description}</p>
                <span className="mt-5 flex items-center gap-2 text-sm font-bold text-[#e16f18]">دخول الصف <ArrowLeft size={16} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container mt-14">
        <div className="grid overflow-hidden rounded-[24px] border border-[#f0d8be] bg-[#fff8f1] md:grid-cols-[0.72fr_1.28fr]">
          <div className="relative min-h-48 overflow-hidden bg-[#243447] p-7 text-white sm:p-9">
            <div className="absolute -bottom-10 -left-8 h-40 w-40 rounded-full border-[26px] border-[#e58a3a]/30" />
            <Sparkles className="relative text-[#f6b569]" size={28} />
            <p className="relative mt-8 text-xs font-bold tracking-[0.1em] text-white/60">ركن التفوق</p>
            <h2 className="relative mt-2 font-kufi text-xl font-bold leading-loose">مهارة صغيرة تصنع فرقًا كبيرًا.</h2>
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-9">
            <p className="text-sm font-bold text-[#b9570c]">نصيحة هذا الأسبوع</p>
            <p className="mt-3 max-w-2xl font-kufi text-base font-bold leading-loose text-[#243447]">لا تبدأ بحل المسألة فورًا؛ اقرأ المطلوب، حدّد المعطيات، ثم اكتب أول خطوة تعرفها بوضوح.</p>
            <Link href="/excellence" className="mt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-[#e16f18]">استعرض نصائح وإرشادات <ArrowLeft size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="container mt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="notebook-heading">
            <span className="index-stub">02</span>
            <p className="eyebrow">آخر الإضافات</p>
            <h2 className="section-title">شروحات حديثة</h2>
          </div>
          <Link href="/grade/1/lessons" className="hidden items-center gap-1.5 text-sm font-bold text-[#e16f18] sm:flex">استعرض كل الشروحات <ArrowLeft size={16} /></Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {lessons.slice(0, 3).map((lesson) => <LessonCard key={lesson.id} {...lesson} />)}
        </div>
        <Link href="/grade/1/lessons" className="mt-5 flex items-center justify-center gap-1.5 rounded-xl border border-[#e8e5de] bg-white px-4 py-3 text-sm font-bold text-[#243447] sm:hidden">استعرض كل الشروحات <ArrowLeft size={16} /></Link>
      </section>

      <section className="container mt-14">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#e8e5de] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div><p className="font-kufi text-base font-bold text-[#243447]">لديك اقتراح لمورد أو درس؟</p><p className="mt-2 text-sm leading-6 text-[#667085]">يسعدنا استقبال المقترحات التي تخدم طلاب المرحلة الثانوية.</p></div>
          <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#fff0e1] px-5 py-3 text-sm font-bold text-[#b9570c] transition hover:bg-[#ffe5cc]">تواصل معنا <ArrowUpLeft size={17} /></Link>
        </div>
      </section>
    </div>
  );
}
