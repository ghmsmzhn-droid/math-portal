/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — التواصل صفحة موجزة ومباشرة،
 * جاهزة لاستبدال وسيلة الاتصال الحقيقية من دون إرباك زائر المدونة.
 */
import { MessageCircleMore, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="page-shell">
      <section className="container max-w-4xl pt-10 sm:pt-14">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#fff0e1] text-[#d96713]"><MessageCircleMore size={28} /></span>
        <p className="eyebrow mt-6">تواصل معنا</p>
        <h1 className="mt-2 font-kufi text-2xl font-bold leading-relaxed text-[#243447] sm:text-3xl">ملاحظتك تساعد في تحسين المحتوى.</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#667085]">يمكن تخصيص هذه الصفحة لاحقًا بوضع بريد المدونة الرسمي أو نموذج تواصل أو رابط رسالة مباشرة. في النسخة النهائية لن يظهر أي رابط قبل إدخال وسيلة التواصل الصحيحة.</p>
        <div className="mt-10 rounded-2xl border border-dashed border-[#cfd6df] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3"><Send className="text-[#e58a3a]" size={21} /><h2 className="font-kufi text-base font-bold text-[#243447]">حقل التواصل جاهز للتخصيص</h2></div>
          <p className="mt-3 text-sm leading-7 text-[#667085]">عند تزويدنا بالبريد أو رابط النموذج أو حساب التواصل المعتمد، يوضع هنا كزر رئيسي واضح ومباشر.</p>
        </div>
      </section>
    </div>
  );
}
