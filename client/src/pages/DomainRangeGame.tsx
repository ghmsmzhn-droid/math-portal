/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» في صورة لعبة قصيرة؛ خلفية شبكية خافتة
 * وبطاقة سؤال عربية واضحة مع البرتقالي للفعل التالي والكحلي للثقة التعليمية.
 */
import { useMemo, useState } from "react";
import { CheckCircle2, ChevronLeft, CircleHelp, RotateCcw, Sparkles, Trophy } from "lucide-react";
import { Link } from "wouter";
import GameCanvas from "@/components/GameCanvas";
import { domainRangeQuestions } from "@/game/domainRangeQuestions";

export default function DomainRangeGame() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const question = domainRangeQuestions[index];
  const complete = index === domainRangeQuestions.length - 1 && answered;
  const progress = Math.round(((index + (answered ? 1 : 0)) / domainRangeQuestions.length) * 100);
  const isCorrect = selected === question.answer;
  const relationParts = useMemo(() => question.relation.replace(/[{}]/g, ""), [question.relation]);

  const check = () => {
    if (!selected || checked) return;
    setChecked(true);
    setAnswered(true);
    if (selected === question.answer) setScore((value) => value + 10);
  };
  const next = () => {
    if (!checked) return;
    if (index < domainRangeQuestions.length - 1) {
      setIndex((value) => value + 1);
      setSelected(null);
      setChecked(false);
      setAnswered(false);
    }
  };
  const restart = () => { setIndex(0); setSelected(null); setChecked(false); setAnswered(false); setScore(0); };

  return (
    <main dir="rtl" className="relative min-h-screen overflow-hidden bg-[#fffdf8] px-4 py-6 text-[#243447] sm:px-7 sm:py-10">
      <GameCanvas />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,253,248,.94),rgba(255,253,248,.83))]" />
      <div className="relative mx-auto w-full max-w-3xl">
        <Link href="/grade/2/games" className="inline-flex items-center gap-1 rounded-full border border-[#d7e0e9] bg-white/90 px-4 py-2 text-xs font-bold text-[#36536b] shadow-sm transition hover:border-[#e58a3a] hover:text-[#b65a15]"><ChevronLeft size={16} />العودة إلى ألعاب الثاني الثانوي</Link>
        <section className="mt-4 overflow-hidden rounded-[30px] border border-white/70 bg-white/90 shadow-[0_24px_70px_rgba(28,50,74,.16)] backdrop-blur-sm">
          <header className="relative overflow-hidden bg-[#17324d] px-6 py-7 text-white sm:px-10">
            <img src={`${import.meta.env.BASE_URL}assets/math-gateway-hero.svg`} alt="مرجع بصري للعبة المجال والمدى" className="absolute inset-0 h-full w-full object-cover opacity-20" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div><span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#ffe2bf]"><Sparkles size={14} />بطاقة تدريب تفاعلية</span><h1 className="mt-3 font-kufi text-2xl font-bold sm:text-3xl">تحدي المجال والمدى</h1><p className="mt-2 text-sm leading-7 text-white/80">اختر المجموعة الصحيحة في كل علاقة، واكتشف الفرق بين المجال والمدى.</p></div>
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center"><span className="block font-kufi text-2xl font-bold text-[#ffe2bf]">{new Intl.NumberFormat("ar-EG").format(score)}</span><span className="text-xs font-bold text-white/75">نقطة</span></div>
            </div>
          </header>

          <div className="space-y-5 p-5 sm:p-8">
            <div className="rounded-2xl border border-[#e5e9ee] bg-[#fbfcfd] p-4"><div className="mb-2 flex justify-between text-xs font-bold text-[#667085]"><span>تقدمك في اللعبة</span><span>{new Intl.NumberFormat("ar-EG").format(progress)}٪</span></div><div className="h-2.5 overflow-hidden rounded-full bg-[#e8edf2]"><div className="h-full rounded-full bg-gradient-to-l from-[#e58a3a] to-[#f4b16b] transition-all duration-300" style={{ width: `${progress}%` }} /></div></div>

            {!complete ? <section className="rounded-[24px] border border-[#dce6ed] bg-white p-5 sm:p-7"><div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-[#738092]"><span>السؤال {new Intl.NumberFormat("ar-EG").format(index + 1)} من {new Intl.NumberFormat("ar-EG").format(domainRangeQuestions.length)}</span><span className="rounded-full bg-[#fff2e5] px-3 py-1 text-[#aa5816]">اختر {question.prompt}</span></div><h2 className="mt-5 font-kufi text-lg font-bold leading-loose text-[#17324d]">للعلاقة التالية، ما {question.prompt}؟</h2><div dir="ltr" className="mt-4 overflow-x-auto rounded-2xl border border-dashed border-[#efb373] bg-[#fffaf5] px-4 py-4 text-center font-mono text-sm font-bold tracking-wide text-[#17324d] sm:text-lg"><span className="whitespace-nowrap">{relationParts}</span></div><div className="mt-5 grid gap-3">{question.choices.map((choice) => { const selectedClass = selected === choice ? "border-[#e58a3a] bg-[#fff4e8] text-[#9a4b0e]" : "border-[#dce5ec] bg-white text-[#344054] hover:border-[#e58a3a]"; const correctClass = checked && choice === question.answer ? "border-[#4b9a76] bg-[#eef9f3] text-[#176a48]" : ""; const wrongClass = checked && selected === choice && choice !== question.answer ? "border-[#d96c65] bg-[#fff3f2] text-[#9d332e]" : ""; return <button key={choice} type="button" disabled={checked} onClick={() => setSelected(choice)} className={`rounded-2xl border-2 px-4 py-3.5 text-center text-sm font-bold transition ${selectedClass} ${correctClass} ${wrongClass}`}><span dir="ltr" className="inline-block">{choice}</span></button>; })}</div><div className="mt-5 flex flex-wrap gap-3"><button type="button" onClick={check} disabled={!selected || checked} className="rounded-xl bg-[#e58a3a] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_20px_rgba(229,138,58,.24)] transition enabled:hover:bg-[#c96d23] disabled:cursor-not-allowed disabled:opacity-45">تحقق من الإجابة</button>{checked && <button type="button" onClick={next} className="rounded-xl bg-[#17324d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#284b6b]">{index === domainRangeQuestions.length - 1 ? "عرض النتيجة" : "السؤال التالي"}</button>}</div>{checked && <div className={`mt-4 flex gap-2 rounded-2xl border p-4 text-sm font-bold leading-7 ${isCorrect ? "border-[#b9e0c9] bg-[#f0fbf4] text-[#166a47]" : "border-[#f0c7c5] bg-[#fff5f4] text-[#9b3631]"}`}>{isCorrect ? <CheckCircle2 className="mt-1 shrink-0" size={18} /> : <CircleHelp className="mt-1 shrink-0" size={18} />}<span>{isCorrect ? `أحسنت. ${question.explanation}` : `الإجابة الصحيحة هي: ${question.answer}. ${question.explanation}`}</span></div>}</section> : <section className="rounded-[24px] border border-[#f0c27e] bg-[#fff9f2] p-7 text-center"><Trophy className="mx-auto text-[#d67a24]" size={38} /><h2 className="mt-4 font-kufi text-2xl font-bold text-[#17324d]">أكملت التحدي</h2><p className="mt-3 text-sm leading-7 text-[#5e6c7a]">حصلت على {new Intl.NumberFormat("ar-EG").format(score)} من أصل {new Intl.NumberFormat("ar-EG").format(domainRangeQuestions.length * 10)} نقاط. راجع الفرق بين القيمة الأولى والثانية في كل زوج مرتب.</p><button type="button" onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#e58a3a] px-5 py-3 text-sm font-bold text-white"><RotateCcw size={17} />إعادة اللعب</button></section>}

            <p className="text-center text-xs leading-6 text-[#788493]">قاعدة سريعة: المجال هو القيم الأولى، والمدى هو القيم الثانية في الأزواج المرتبة.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
