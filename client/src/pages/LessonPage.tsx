/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — الشرح الداخلي يقسم الفكرة إلى تعريف
 * وأمثلة وحل، ثم يدعو الطالب للانتقال إلى المورد أو التدريب التالي بوضوح.
 */
import { ArrowLeft, ChevronLeft, Lightbulb } from "lucide-react";
import { Link } from "wouter";
import { getGrade, getLesson } from "@/data/site";

export default function LessonPage({ gradeId, slug }: { gradeId: string; slug: string }) {
  const grade = getGrade(gradeId);
  const lesson = getLesson(gradeId, slug);
  if (!lesson || slug !== "periodic-function") return <div className="container py-16 text-center text-[#667085]">هذا الشرح غير متاح حاليًا.</div>;
  return (
    <article className="page-shell">
      <div className="container max-w-4xl pt-8 sm:pt-12">
        <Link href={`/grade/${grade.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-[#667085] transition-colors hover:text-[#e16f18]"><ChevronLeft size={16} /> العودة إلى {grade.shortName}</Link>
        <header className="notebook-copy mt-5 rounded-[28px] border border-[#e8e5de] bg-white p-7 sm:p-10">
          <span className="notebook-tab">{lesson.unit} · شرح داخلي</span>
          <p className="eyebrow mt-5">الصف الثاني الثانوي</p>
          <h1 className="mt-2 font-kufi text-3xl font-bold leading-[1.9] text-[#243447] sm:text-4xl">الدالة الدورية</h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-8 text-[#667085]">هل تأملت تعاقب فصول السنة، أو شروق الشمس وغروبها، أو نبضات القلب المنتظمة؟ هذه ظواهر تتكرر في فترات ثابتة، والرياضيات تصف هذا السلوك باسم الدورية.</p>
        </header>

        <section className="lesson-notes mt-8 space-y-5">
          <div className="lesson-block"><h2>مفهوم الدالة الدورية</h2><p>الدالة الدورية هي الدالة التي تكرر قيمها بانتظام كلما زاد المتغير المستقل <b>س</b> بمقدار ثابت يسمى <b>الدورة</b>.</p><div className="math-box">تكون الدالة د دورية إذا وُجد عدد حقيقي موجب ر &gt; ٠ بحيث: د(س + ر) = د(س) لكل س في مجال الدالة.</div><p className="lesson-note"><Lightbulb size={18} /> أصغر عدد موجب ر يحقق الشرط يسمى دورة الدالة.</p></div>
          <div className="lesson-block"><h2>أمثلة عددية</h2><p>إذا كانت د دالة دورية دورتها ٣، وكان د(١) = ٥، فإن د(٤) = ٥ وكذلك د(٧) = ٥.</p><p>وفي الدوال المثلثية: جا(٣٠°) = ٠٫٥، وعند إضافة دورة كاملة ٣٦٠° نحصل على جا(٣٩٠°) = ٠٫٥.</p></div>
          <div className="lesson-block"><h2>تطبيقات على الدورية</h2><ol><li>د(س) = [س] ليست دورية؛ لأن الشرط لا يتحقق لأي ر موجب.</li><li>د(س) = س − [س − ١/٣] دورية ودورتها ر = ١.</li><li>د(س) = جا س دورية ودورتها ر = ٢π، أو ٣٦٠° عند القياس بالدرجات.</li></ol></div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3"><Link href="/grade/2/tests" className="inline-flex items-center gap-2 rounded-xl bg-[#e58a3a] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_20px_rgba(229,138,58,.22)]">انتقل إلى اختبار الوحدة <ArrowLeft size={16} /></Link><Link href="/grade/2" className="inline-flex items-center gap-2 rounded-xl border border-[#d9dee4] bg-white px-5 py-3 text-sm font-bold text-[#344054]">العودة إلى موارد الصف</Link></div>
      </div>
    </article>
  );
}
