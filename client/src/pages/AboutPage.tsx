/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — صفحة تعريف هادئة، لا تكرر الواجهة
 * بل تشرح بوضوح ما تقدمه المدونة وكيف يصل الطالب إلى المورد الصحيح.
 */
import { CheckCircle2 } from "lucide-react";

const principles = ["المحتوى مرتب حسب الصف الدراسي قبل أي تصنيف آخر.", "الملخصات والاختبارات والألعاب موجودة في صفحات مستقلة وواضحة.", "الروابط الخارجية والملفات الكبيرة تفتح في نافذة جديدة عند الحاجة."];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="container max-w-4xl pt-10 sm:pt-14">
        <p className="eyebrow">عن المدونة</p>
        <h1 className="mt-2 font-kufi text-2xl font-bold leading-relaxed text-[#243447] sm:text-3xl">تعليم منظم يبدأ من صفك الدراسي.</h1>
        <p className="mt-5 max-w-3xl text-[15px] leading-8 text-[#667085]">بوابة الرياضيات التعليمية مساحة مخصصة لطلاب المرحلة الثانوية، تجمع الموارد التعليمية في مسار واضح: اختر صفك، حدد ما تحتاجه، ثم انتقل إلى الدرس أو الملف أو النشاط المناسب.</p>
        <div className="mt-10 rounded-2xl border border-[#e8e5de] bg-white p-6 sm:p-8">
          <h2 className="font-kufi text-lg font-bold text-[#243447]">ما الذي يميز طريقة العرض؟</h2>
          <div className="mt-6 space-y-4">
            {principles.map((principle) => <p key={principle} className="flex gap-3 text-sm leading-7 text-[#475467]"><CheckCircle2 className="mt-1 shrink-0 text-[#e58a3a]" size={19} />{principle}</p>)}
          </div>
        </div>
      </section>
    </div>
  );
}
