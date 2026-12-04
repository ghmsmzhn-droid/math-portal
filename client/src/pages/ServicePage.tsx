/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — الموارد تُعرض كقائمة روابط منظمة؛
 * الملخصات الكبيرة لا تضمّن داخل الصفحة بل تُفتح أو تُنزّل في نافذة جديدة.
 */
import { ArrowUpLeft, ChevronLeft, Download, ExternalLink, FileText, Gamepad2, PenLine } from "lucide-react";
import { Link } from "wouter";
import { getGrade, resources, resourceTypes } from "@/data/site";

const visualByService = {
  summaries: { icon: FileText, action: "فتح الملف في نافذة جديدة", note: "يمكن تنزيل الملف أو فتحه في نافذة مستقلة. لا يتم عرضه داخل الصفحة حفاظًا على سرعة التصفح.", item: "ملخص الوحدة" },
  tests: { icon: PenLine, action: "فتح الاختبار في نافذة جديدة", note: "تُفتح الاختبارات الخارجية في نافذة جديدة حتى يبقى مسارك داخل المدونة واضحًا.", item: "اختبار تدريبي" },
  games: { icon: Gamepad2, action: "بدء النشاط في نافذة جديدة", note: "تفتح الألعاب التفاعلية في نافذة جديدة، ثم يمكنك العودة إلى صفحة الصف في أي وقت.", item: "نشاط تفاعلي" },
} as const;

export default function ServicePage({ gradeId, serviceKey }: { gradeId: string; serviceKey: string }) {
  const grade = getGrade(gradeId);
  const resource = resourceTypes.find((item) => item.key === serviceKey) ?? resourceTypes[0];
  const config = visualByService[resource.key];
  const Icon = config.icon;
  const listedResources = resources[grade.id][resource.key];

  return (
    <div className="page-shell">
      <section className="container pt-8 sm:pt-12">
        <Link href={`/grade/${grade.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-[#667085] transition-colors hover:text-[#e16f18]"><ChevronLeft size={16} /> العودة إلى {grade.shortName}</Link>
        <div className="mt-5 max-w-3xl">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#fff0e1] text-[#d96713]"><Icon size={28} /></span>
          <span className="notebook-tab mt-6">فهرس موارد الصف · مرتبة حسب الوحدة</span>
          <p className="eyebrow mt-4">{grade.name}</p>
          <h1 className="font-kufi text-2xl font-bold leading-relaxed text-[#243447] sm:text-3xl">{resource.name}</h1>
          <p className="mt-3 text-[15px] leading-7 text-[#667085]">{resource.description}</p>
        </div>
      </section>

      <section className="container mt-10">
        <div className="notebook-note rounded-2xl border border-[#f0d8be] bg-[#fff8f1] p-5 text-sm leading-7 text-[#6d4e31]">
          <span className="font-bold">طريقة الاستخدام: </span>{config.note}
        </div>
        <div className="mt-5 space-y-3">
          {listedResources.length === 0 && <div className="rounded-2xl border border-dashed border-[#cfd6df] bg-white p-6 text-sm leading-7 text-[#667085]">هذا القسم جاهز لإضافة المحتوى، وستظهر فيه روابط الوحدات حال توفرها.</div>}
          {listedResources.map((item, index) => (
            <a
              key={item.title}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="resource-file group flex items-center gap-4 rounded-2xl border border-[#e8e5de] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#d4dbe3] hover:shadow-[0_12px_24px_rgba(36,52,71,0.06)]"
            >
              <span className="file-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f4f6f8] text-[#243447]">{resource.key === "summaries" ? <Download size={20} /> : <Icon size={20} />}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-kufi text-sm font-bold text-[#243447]">{item.title}</span>
                <span className="mt-1 block text-xs text-[#667085]">{item.description}</span>
                {item.status === "sharing-check" && <span className="mt-1 block text-[11px] font-bold text-[#b9570c]">ينصح بالتأكد من إعداد مشاركة الرابط قبل النشر.</span>}
              </span>
              <span className="hidden items-center gap-1.5 text-xs font-bold text-[#e16f18] sm:flex">{item.action} <ArrowUpLeft size={16} /></span>
              <ExternalLink className="shrink-0 text-[#667085] sm:hidden" size={18} />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
