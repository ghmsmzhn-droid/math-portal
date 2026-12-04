/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — كل خدمة تؤدي إلى صفحة فرعية واحدة
 * واضحة، والملفات الكبيرة تفتح أو تُنزّل خارج الصفحة بدل تضمينها بداخلها.
 */
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import type { Grade, resourceTypes } from "@/data/site";

type Resource = (typeof resourceTypes)[number];

export function ResourceCard({ grade, resource }: { grade: Grade; resource: Resource }) {
  const Icon = resource.icon;
  return (
    <Link
      href={`/grade/${grade.id}/${resource.key}`}
      className="resource-card group flex min-h-[192px] flex-col rounded-2xl border border-[#e8e5de] bg-white p-5 shadow-[0_10px_30px_rgba(36,52,71,0.05)] transition duration-200 hover:-translate-y-1 hover:border-[#d4dbe3] hover:shadow-[0_18px_38px_rgba(36,52,71,0.10)]"
    >
      <span className={`grid h-12 w-12 place-items-center rounded-xl ${grade.accent === "blue" ? "bg-[#eaf3fb] text-[#2f6f95]" : grade.accent === "sage" ? "bg-[#edf5ef] text-[#497956]" : "bg-[#f3edf8] text-[#735484]"}`}>
        <Icon size={24} strokeWidth={1.8} />
      </span>
      <h3 className="mt-5 font-kufi text-base font-bold text-[#243447]">{resource.name}</h3>
      <p className="mt-2 text-sm leading-6 text-[#667085]">{resource.description}</p>
      <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-bold text-[#e16f18]">استعرض القسم <ArrowLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-1" /></span>
    </Link>
  );
}
