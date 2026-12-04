/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — اللعبة بطاقة تدريب مرتبطة بالبوابة؛
 * مستوياتها وأسئلتها واضحة، ويحفظ التقدم محليًا كي يستطيع الطالب متابعة التدريب.
 */
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, CircleCheck, CircleX, Gamepad2, RotateCcw, Trophy } from "lucide-react";
import { Link } from "wouter";

type Question = { type: "tf"; text: string; answer: string } | { type: "mcq"; text: string; choices: string[]; answer: number };
const STORAGE_KEY = "math_gateway_alirtibat_progress";
const levels: Question[][] = [
  [
    { type: "tf", text: "إذا كان د(س) = ٥، فإن د(١٠) = ٥.", answer: "صائبة" }, { type: "tf", text: "التطبيق الثابت يعطي نفس القيمة لكل المدخلات.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = س، فهذا يسمى:", choices: ["أ) ثابتًا", "ب) مطابقًا", "ج) غامرًا"], answer: 1 }, { type: "mcq", text: "ناتج (ق ∘ د)(س) يعني:", choices: ["أ) د(ق(س))", "ب) ق(د(س))", "ج) ق + د"], answer: 1 }, { type: "tf", text: "إذا كانت الصورة واحدة لكل عنصر، فهذا يسمى تطبيقًا.", answer: "صائبة" }, { type: "mcq", text: "مجال التطبيق هو:", choices: ["أ) مجموعة البداية", "ب) مجموعة النهاية", "ج) مجموعة القيم الناتجة"], answer: 0 }, { type: "tf", text: "يمكن أن يكون للتطبيق أكثر من صورة للعنصر الواحد.", answer: "خاطئة" }, { type: "mcq", text: "إذا كان د(س) = س + ٢، فإن د(٣) =", choices: ["أ) ٥", "ب) ٦", "ج) ٢"], answer: 0 }, { type: "tf", text: "مدى التطبيق هو مجموعة القيم الخارجة.", answer: "صائبة" }, { type: "mcq", text: "التطبيق الذي يربط كل عنصر بنفسه يسمى:", choices: ["أ) ثابتًا", "ب) مطابقًا", "ج) عكسيًا"], answer: 1 },
  ],
  [
    { type: "mcq", text: "إذا كان د(س) = ٣س، فإن د(٢) =", choices: ["أ) ٣", "ب) ٦", "ج) ٩"], answer: 1 }, { type: "tf", text: "التطبيق العكسي يعكس العلاقة بين المدخل والمخرج.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = س − ٤، فإن د⁻¹(س) =", choices: ["أ) س + ٤", "ب) س − ٤", "ج) ٤ − س"], answer: 0 }, { type: "tf", text: "التطبيق الغامر هو الذي يغطي كل عناصر المجال المقابل.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = س²، فإن د(٣) =", choices: ["أ) ٦", "ب) ٩", "ج) ٣"], answer: 1 }, { type: "tf", text: "العلاقة التي تعطي عنصرين مختلفين نفس الصورة ليست متباينة.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = س ÷ ٢، فإن د(٨) =", choices: ["أ) ٤", "ب) ٦", "ج) ٢"], answer: 0 }, { type: "tf", text: "التقابل يعني غامر ومتباين في الوقت نفسه.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = ١٠، فهذا التطبيق:", choices: ["أ) ثابت", "ب) مطابق", "ج) عكسي"], answer: 0 }, { type: "tf", text: "في التطبيق الثابت، المدى يحتوي غالبًا على عنصر واحد.", answer: "صائبة" },
  ],
  [
    { type: "mcq", text: "إذا كان د(س) = ٢س + ١، فإن د(٤) =", choices: ["أ) ٨", "ب) ٩", "ج) ٧"], answer: 1 }, { type: "mcq", text: "إذا كان د(س) = س + ٦، فإن د⁻¹(س) =", choices: ["أ) س − ٦", "ب) س + ٦", "ج) ٦ − س"], answer: 0 }, { type: "tf", text: "كل تطبيق مطابق هو تقابل.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = |س|، فإن د(−٥) =", choices: ["أ) ٥", "ب) −٥", "ج) ٠"], answer: 0 }, { type: "tf", text: "قد يكون التطبيق غامرًا لكنه غير متباين.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = ٤س، فإن د⁻¹(١٢) =", choices: ["أ) ٣", "ب) ٤", "ج) ٦"], answer: 0 }, { type: "tf", text: "إذا كان التطبيق ثابتًا، فإن جميع القيم تساوي نفس الناتج.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = س² + ١، فإن د(٢) =", choices: ["أ) ٤", "ب) ٥", "ج) ٦"], answer: 1 }, { type: "tf", text: "الصورة العكسية هي العناصر التي تعطي ناتجًا معينًا.", answer: "صائبة" }, { type: "mcq", text: "إذا كان د(س) = س، فإن د⁻¹(س) =", choices: ["أ) س", "ب) ٢س", "ج) س + ١"], answer: 0 },
  ],
];

const toArabic = (value: number) => new Intl.NumberFormat("ar-EG").format(value);
const totalQuestions = levels.flat().length;

export default function AlirtibatGamePage() {
  const [studentName, setStudentName] = useState("");
  const [level, setLevel] = useState(0);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | number | null>(null);
  const [feedback, setFeedback] = useState<{ type: "good" | "bad"; text: string } | null>(null);
  const question = levels[level][index];
  const questionKey = `${level}-${index}`;
  const completed = answered.length === totalQuestions;
  const progress = Math.round((answered.length / totalQuestions) * 100);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      setStudentName(parsed.studentName ?? ""); setLevel(parsed.level ?? 0); setIndex(parsed.index ?? 0); setScore(parsed.score ?? 0); setCorrect(parsed.correct ?? 0); setAnswered(parsed.answered ?? []);
    } catch { /* تجاهل بيانات محلية غير صالحة */ }
  }, []);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify({ studentName, level, index, score, correct, answered })); }, [studentName, level, index, score, correct, answered]);

  const choices = useMemo(() => question.type === "tf" ? ["صائبة", "خاطئة"] : question.choices, [question]);
  const resetQuestion = () => { setSelected(null); setFeedback(null); };
  const changeLevel = (nextLevel: number) => { setLevel(nextLevel); setIndex(0); resetQuestion(); };
  const checkAnswer = () => {
    if (selected === null) { setFeedback({ type: "bad", text: "اختر إجابة أولًا، ثم تحقق منها." }); return; }
    if (answered.includes(questionKey)) { setFeedback({ type: "good", text: "تمت الإجابة عن هذا السؤال مسبقًا. انتقل إلى السؤال التالي." }); return; }
    const isCorrect = selected === question.answer;
    setAnswered((current) => [...current, questionKey]);
    if (isCorrect) { setScore((value) => value + 10); setCorrect((value) => value + 1); setFeedback({ type: "good", text: "إجابة صحيحة. أحسنت، تابع تقدمك." }); }
    else { const answer = question.type === "mcq" ? question.choices[question.answer] : question.answer; setFeedback({ type: "bad", text: `إجابة غير صحيحة. الإجابة الصحيحة: ${answer}` }); }
  };
  const nextQuestion = () => { if (index < levels[level].length - 1) setIndex(index + 1); else if (level < levels.length - 1) { setLevel(level + 1); setIndex(0); } else { setFeedback({ type: "good", text: "أكملت جميع أسئلة اللعبة. راجع الإجابات ثم أعد التدريب عند الحاجة." }); return; } resetQuestion(); };
  const resetGame = () => { setLevel(0); setIndex(0); setScore(0); setCorrect(0); setAnswered([]); resetQuestion(); };

  return (
    <div className="page-shell">
      <section className="container max-w-2xl pt-7 sm:pt-10">
        <Link href="/grade/1/games" className="inline-flex items-center gap-1 text-sm font-bold text-[#667085] hover:text-[#e16f18]"><ChevronLeft size={16} /> العودة إلى ألعاب الصف الأول</Link>
        <div className="game-frame mt-5 overflow-hidden rounded-[28px] border border-[#dbe2e9] bg-white shadow-[0_20px_50px_rgba(23,50,77,0.11)]">
          <header className="game-header p-6 text-center text-white sm:p-8"><span className="game-tab">بطاقة تدريب · التطبيقات والاقترانات</span><Gamepad2 className="mx-auto mt-4 text-[#f6c878]" size={28} /><h1 className="mt-3 font-kufi text-xl font-bold">لعبة الارتباط</h1><p className="mt-2 text-sm text-white/80">ثلاثة مستويات · ٣٠ سؤالًا · حفظ للتقدم داخل المتصفح</p></header>
          <div className="space-y-4 p-4 sm:p-6">
            <label className="block rounded-2xl border border-[#e3e9ef] bg-white p-4"><span className="text-sm font-bold text-[#243447]">اسم الطالب أو الطالبة</span><input value={studentName} onChange={(event) => setStudentName(event.target.value)} className="mt-3 w-full rounded-xl border-2 border-[#d7e0ea] bg-white px-4 py-3 text-sm text-[#243447] outline-none transition focus:border-[#e58a3a]" placeholder="اكتب الاسم هنا..." /></label>
            <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl border border-[#e3e9ef] bg-white p-4 text-center"><span className="block font-kufi text-xl font-bold text-[#17324d]">{toArabic(score)}</span><span className="mt-1 block text-xs text-[#6b7785]">النقاط</span></div><div className="rounded-2xl border border-[#e3e9ef] bg-white p-4 text-center"><span className="block font-kufi text-xl font-bold text-[#17324d]">{toArabic(correct)}</span><span className="mt-1 block text-xs text-[#6b7785]">الإجابات الصحيحة</span></div></div>
            <div className="rounded-2xl border border-[#e3e9ef] bg-white p-4"><div className="mb-2 flex justify-between text-xs font-bold text-[#6b7785]"><span>شريط التقدم</span><span>{toArabic(progress)}٪</span></div><div className="h-3 overflow-hidden rounded-full bg-[#e5ebf1]"><div className="h-full rounded-full bg-gradient-to-l from-[#c8a45d] to-[#4a8fa3] transition-all duration-300" style={{ width: `${progress}%` }} /></div></div>
            <div className="grid grid-cols-3 gap-2">{levels.map((_, item) => <button type="button" key={item} onClick={() => changeLevel(item)} className={`rounded-xl px-2 py-3 text-xs font-bold transition ${level === item ? "bg-[#e58a3a] text-white shadow-[0_8px_16px_rgba(229,138,58,.22)]" : "bg-[#e8eef4] text-[#17324d] hover:bg-[#dae5ef]"}`}>المستوى {toArabic(item + 1)}</button>)}</div>
            <section className="game-question rounded-[22px] border border-[#e3e9ef] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-[#6b7785]"><span>تمرين المستوى {toArabic(level + 1)}</span><span>السؤال {toArabic(index + 1)} من {toArabic(levels[level].length)}</span></div>
              <p className="mt-5 font-kufi text-[15px] font-bold leading-loose text-[#17212b]">{question.text}</p>
              <div className="mt-5 grid gap-2">
                {choices.map((choice, optionIndex) => {
                  const option = question.type === "tf" ? choice : optionIndex;
                  const choiceClass = selected === option ? "border-[#e58a3a] bg-[#fff8f1] text-[#9b5012]" : "border-[#dce4ec] bg-white text-[#344054] hover:border-[#e58a3a]";
                  return <button type="button" key={choice} onClick={() => setSelected(option)} className={`rounded-xl border-2 px-4 py-3 text-right text-sm font-bold transition ${choiceClass}`}>{choice}</button>;
                })}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2"><button type="button" onClick={checkAnswer} className="rounded-xl bg-gradient-to-l from-[#e58a3a] to-[#c56b1e] px-3 py-3 text-sm font-bold text-white active:scale-[.97]">تحقق</button><button type="button" onClick={nextQuestion} className="rounded-xl bg-[#e9edf3] px-3 py-3 text-sm font-bold text-[#17324d] active:scale-[.97]">التالي</button></div>
              {feedback && <div className={"mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm font-bold leading-7 " + (feedback.type === "good" ? "border-[#b6e3ce] bg-[#edfbf4] text-[#0e704b]" : "border-[#f0cac9] bg-[#fff4f4] text-[#a53431]")}>{feedback.type === "good" ? <CircleCheck className="mt-1 shrink-0" size={18} /> : <CircleX className="mt-1 shrink-0" size={18} />}<span>{feedback.text}</span></div>}
            </section>
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#f5f8fb] p-4"><span className="inline-flex items-center gap-2 text-xs font-bold text-[#567]"><Trophy size={17} className="text-[#c8a45d]" />{completed ? "اكتملت اللعبة، أحسنت." : "التقدم محفوظ في هذا المتصفح."}</span><button type="button" onClick={resetGame} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#17324d] hover:text-[#b9570c]"><RotateCcw size={15} />إعادة اللعبة</button></div>
          </div>
        </div>
      </section>
    </div>
  );
}
