/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — بطاقة الدرس تعريف موجز ومسار مباشر
 * إلى الشرح، من دون حشو معلومات أو واجهات تشتت تركيز الطالب.
 */
import { ArrowLeft, ArrowUpLeft, BookOpen } from "lucide-react";
import { Link } from "wouter";

export function LessonCard({ title, unit, time, href, external }: { title: string; unit: string; time: string; href: string; external?: boolean }) {
  const content = <><div className="flex items-center justify-between gap-3 text-xs font-bold text-[#667085]"><span className="inline-flex items-center gap-1.5"><BookOpen size={14} /> {unit}</span><span className="rounded-full bg-[#f4f6f8] px-2.5 py-1">{time}</span></div><h3 className="mt-5 font-kufi text-base font-bold leading-7 text-[#243447]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#667085]">شرح مختصر ومنظم يساعدك على الانتقال إلى خطوات الحل بوضوح.</p><span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-[#243447] transition-colors group-hover:text-[#e16f18]">{external ? "فتح الشرح" : "اقرأ الشرح"} {external ? <ArrowUpLeft size={16} /> : <ArrowLeft size={16} />}</span></>;
  return (
    external ? <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-[210px] flex-col rounded-2xl border border-[#e8e5de] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(36,52,71,0.08)]">{content}</a> : <Link href={href} className="group flex min-h-[210px] flex-col rounded-2xl border border-[#e8e5de] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(36,52,71,0.08)]">{content}</Link>
  );
}
