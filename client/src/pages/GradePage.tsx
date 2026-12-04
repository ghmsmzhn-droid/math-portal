/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — صفحة الصف قصيرة ومركزة:
 * عنوان الصف، خدماته الثلاث، ثم الشروحات الأحدث؛ لا أقسام إضافية مشتتة.
 */
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { getGrade, lessons, resourceTypes } from "@/data/site";
import { ResourceCard } from "@/components/ResourceCard";
import { LessonCard } from "@/components/LessonCard";

export default function GradePage({ gradeId }: { gradeId: string }) {
  const grade = getGrade(gradeId);
  const GradeIcon = grade.icon;
  const latestLessons = lessons.filter((lesson) => lesson.grade === grade.id).slice(0, 3);
  const accentClass = grade.accent === "blue" ? "text-[#2f6f95] bg-[#eaf3fb]" : grade.accent === "sage" ? "text-[#497956] bg-[#edf5ef]" : "text-[#735484] bg-[#f3edf8]";

  return (
    <div className="page-shell">
      <section className="container pt-8 sm:pt-12">
        <Link href="/" className="inline-flex items-center gap-1 text-sm font-bold text-[#667085] transition-colors hover:text-[#e16f18]"><ChevronLeft size={16} /> العودة إلى الرئيسية</Link>
        <div className="grade-hero mt-5 overflow-hidden rounded-[28px] border border-[#e8e5de] bg-white">
          <div className="grid min-h-[270px] items-stretch md:grid-cols-[1fr_0.9fr]">
            <div className="notebook-copy relative z-10 flex flex-col justify-center p-7 sm:p-10 md:p-12">
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${accentClass}`}><GradeIcon size={29} strokeWidth={1.7} /></span>
              <span className="notebook-tab mt-6">فهرس الصف · الخدمات ثم الدروس</span>
              <p className="mt-4 text-sm font-bold text-[#667085]">المسار الدراسي</p>
              <h1 className="mt-2 font-kufi text-2xl font-bold leading-relaxed text-[#243447] sm:text-3xl">{grade.name}</h1>
              <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#667085]">{grade.description}</p>
            </div>
            <div className="relative min-h-[190px] overflow-hidden bg-[#f4f6f8] md:min-h-full">
              <img src={grade.image} alt="" className="h-full w-full object-cover object-right" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/10" />
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="notebook-heading">
            <span className="index-stub">01</span>
            <p className="eyebrow">موردك التالي</p>
            <h2 className="section-title">الخدمات التعليمية</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#667085]">اختر الخدمة التي تحتاجها الآن، ثم انتقل إليها في صفحة مستقلة وواضحة.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {resourceTypes.map((resource) => <ResourceCard key={resource.key} grade={grade} resource={resource} />)}
        </div>
      </section>

      <section className="container mt-14">
        <div className="flex items-end justify-between gap-4">
          <div className="notebook-heading">
            <span className="index-stub">02</span>
            <p className="eyebrow">تابع الجديد</p>
            <h2 className="section-title">آخر الشروحات</h2>
          </div>
          <Link href={`/grade/${grade.id}/lessons`} className="hidden items-center gap-1.5 text-sm font-bold text-[#e16f18] sm:flex">جميع الشروحات <ArrowLeft size={16} /></Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {latestLessons.map((lesson) => <LessonCard key={lesson.id} {...lesson} />)}
        </div>
        <Link href={`/grade/${grade.id}/lessons`} className="mt-5 flex items-center justify-center gap-1.5 rounded-xl border border-[#e8e5de] bg-white px-4 py-3 text-sm font-bold text-[#243447] sm:hidden">جميع الشروحات <ArrowLeft size={16} /></Link>
      </section>
    </div>
  );
}
