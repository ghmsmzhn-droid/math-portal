/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — تنقل عالمي قصير، ثابت الهوية،
 * يترك للصف الدراسي مكانه الواضح من دون ازدحام أو قوائم جانبية.
 */
import type { ReactNode } from "react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { grades } from "@/data/site";

const primaryLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "عن المدونة" },
  { href: "/contact", label: "تواصل معنا" },
];

function isPrimaryActive(path: string, href: string) {
  return href === "/" ? path === "/" : path.startsWith(href);
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const logoSrc = `${import.meta.env.BASE_URL}assets/math-gateway-logo.svg`;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fffdf9] text-[#243447]" dir="rtl">
      <header className="relative z-20 border-b border-[#e8e5de] bg-[#fffdf9]/95 backdrop-blur">
        <div className="container flex min-h-[76px] items-center justify-between gap-4">
          <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="العودة إلى الرئيسية">
            <img
              className="h-11 w-11 rounded-[14px] object-contain transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105"
              src={logoSrc}
              alt="علامة بوابة الرياضيات التعليمية"
            />
            <span className="leading-tight">
              <span className="block font-kufi text-[15px] font-bold tracking-[-0.03em] text-[#243447]">بوابة الرياضيات</span>
              <span className="mt-0.5 block text-xs text-[#667085]">تعليمية للمرحلة الثانوية</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الأساسي">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isPrimaryActive(location, link.href) ? "bg-[#243447] text-white" : "text-[#475467] hover:bg-[#f3f1eb] hover:text-[#243447]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-[#e8e5de] text-[#243447] transition active:scale-[0.97] md:hidden"
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#e8e5de] bg-[#fffdf9] px-4 py-3 md:hidden" aria-label="التنقل الأساسي على الهاتف">
            <div className="mx-auto flex max-w-xl flex-col gap-1">
              {primaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-bold ${isPrimaryActive(location, link.href) ? "bg-[#243447] text-white" : "text-[#344054]"}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <nav className="relative z-10 border-b border-[#e8e5de] bg-white/70" aria-label="الصفوف الدراسية">
        <div className="container overflow-x-auto scrollbar-none">
          <div className="flex min-w-max items-center justify-start gap-2 py-2.5 md:justify-center">
            <span className="ml-1 text-xs font-bold text-[#7b8494]">انتقل إلى:</span>
            {grades.map((grade) => {
              const active = location.startsWith(`/grade/${grade.id}`);
              return (
                <Link
                  key={grade.id}
                  href={`/grade/${grade.id}`}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition-all ${
                    active
                      ? "border-[#e58a3a] bg-[#fff3e6] text-[#9d4e08]"
                      : "border-transparent bg-[#f4f6f8] text-[#475467] hover:border-[#d8dde3] hover:bg-white"
                  }`}
                >
                  {grade.shortName}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      <main>{children}</main>

      <footer className="mt-16 border-t border-[#e8e5de] bg-white">
        <div className="container grid gap-8 py-10 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img className="h-9 w-9 object-contain" src={logoSrc} alt="" />
              <span className="font-kufi text-sm font-bold">بوابة الرياضيات التعليمية</span>
            </div>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[#667085]">بوابة منظمة لطلاب المرحلة الثانوية، تجمع الدروس والملخصات والاختبارات في طريق واضح من الفهم إلى التدريب.</p>
          </div>
          <div className="sm:justify-self-end">
            <p className="text-xs font-bold tracking-[0.08em] text-[#7b8494]">روابط سريعة</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-[#475467]">
              <Link href="/about" className="hover:text-[#e58a3a]">عن المدونة</Link>
              <Link href="/contact" className="hover:text-[#e58a3a]">تواصل معنا</Link>
              <Link href="/grade/1" className="hover:text-[#e58a3a]">الصفوف الدراسية</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
