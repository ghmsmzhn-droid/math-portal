/**
 * فلسفة التصميم: «دفتر التفوق الهادئ» — الصف الدراسي هو المدخل الأول،
 * والمورد التعليمي يظهر كرابط واضح ومختصر لا كنص طويل أو واجهة مزدحمة.
 */
import { BookOpenCheck, FileDown, Gamepad2, NotebookPen, PenLine, Trophy } from "lucide-react";

export type GradeId = "1" | "2" | "3";
export type ResourceKey = "summaries" | "tests" | "games";

export type Grade = {
  id: GradeId;
  shortName: string;
  name: string;
  description: string;
  accent: "blue" | "sage" | "plum";
  image: string;
  icon: typeof NotebookPen;
};

export type ResourceLink = {
  title: string;
  description: string;
  href: string;
  action: string;
  external?: boolean;
  status?: "ready" | "sharing-check";
};

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  unit: string;
  time: string;
  grade: GradeId;
  href: string;
  external?: boolean;
};

export const grades: Grade[] = [
  { id: "1", shortName: "الأول الثانوي", name: "الصف الأول الثانوي", description: "موارد مرتبة تساعدك على بناء أساس قوي خطوة بخطوة.", accent: "blue", image: `${import.meta.env.BASE_URL}assets/math-gateway-grade-one.svg`, icon: NotebookPen },
  { id: "2", shortName: "الثاني الثانوي", name: "الصف الثاني الثانوي", description: "شروحات ومراجعات منظمة لمتابعة وحداتك بثقة.", accent: "sage", image: `${import.meta.env.BASE_URL}assets/math-gateway-grade-two.svg`, icon: BookOpenCheck },
  { id: "3", shortName: "الثالث الثانوي", name: "الصف الثالث الثانوي", description: "مراجعة مركزة وتدريب واضح للاستعداد للاختبارات.", accent: "plum", image: `${import.meta.env.BASE_URL}assets/math-gateway-grade-three.svg`, icon: Trophy },
];

export const resourceTypes = [
  { key: "summaries", name: "الملخصات", description: "ملفات مرتبة حسب الوحدات، للتنزيل أو الفتح في نافذة جديدة.", icon: FileDown },
  { key: "tests", name: "الاختبارات", description: "اختبارات وحدات وفصول للتدريب والمراجعة.", icon: PenLine },
  { key: "games", name: "الألعاب التفاعلية", description: "تدريب ممتع يعزز فهم المفاهيم الرياضية.", icon: Gamepad2 },
] as const;

export const resources: Record<GradeId, Record<ResourceKey, ResourceLink[]>> = {
  "1": {
    summaries: [{ title: "ملخص وحدة المنطق الرياضي", description: "ملخص الوحدة الثانية في المنطق الرياضي، يفتح في مستند Google مستقل.", href: "https://docs.google.com/document/d/1K_yMBppeKemd9LCojTVYCZ56OUHi0AthCS8C5XaVZZY/edit?usp=drivesdk", action: "فتح الملخص", external: true }],
    tests: [{ title: "اختبار تفاعلي في المنطق الرياضي", description: "اختبار تدريبي تفاعلي مخصص للصف الأول الثانوي.", href: "https://notebook.google.com/notebook/b26837a2-d1e4-479e-b169-2d65ab6a77ee/artifact/e9513da1-4b15-4252-9d58-c9ab2e847f52?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_", action: "بدء الاختبار", external: true, status: "sharing-check" }],
    games: [{ title: "لعبة الارتباط: التطبيقات والاقترانات", description: "ثلاثة مستويات و30 سؤالًا في التطبيقات والاقترانات، مع حفظ التقدم داخل المتصفح.", href: "/grade/1/games/alirtibat", action: "ابدأ اللعبة" }],
  },
  "2": {
    summaries: [{ title: "ملخص الوحدة الثانية: الدالة الحقيقية", description: "ملخص وخبرات دراسية لوحدة الدوال الحقيقية، يفتح في مستند Google مستقل.", href: "https://docs.google.com/document/d/14l3xYI9EXjiDqTjm7CA0DCGVVgajdFSHoM07PIonPKw/edit?usp=drivesdk", action: "فتح الملخص", external: true }],
    tests: [{ title: "اختبار تفاعلي لوحدة الدوال الحقيقية", description: "اختبار مراجعة تفاعلي لوحدة الدوال الحقيقية.", href: "https://notebook.google.com/notebook/755a4d15-1a66-4354-9d78-950cede9b67c/artifact/b213230f-eb62-4d9e-b2ac-8b3925ec52f0?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_", action: "بدء الاختبار", external: true, status: "sharing-check" }],
    games: [{ title: "لعبة تفاعلية لوحدة الدوال الحقيقية", description: "لعبة مراجعة للوحدة الثانية من خلال رابط Google Drive.", href: "https://drive.google.com/file/d/1ruzjNyIjFzbhqDVDWQErmFf8XNTQFPkg/view?usp=drivesdk", action: "فتح اللعبة", external: true, status: "sharing-check" }],
  },
  "3": { summaries: [], tests: [], games: [] },
};

export const lessons: Lesson[] = [
  { id: "integer-powers", slug: "integer-powers", title: "شرح درس القوى الصحيحة", unit: "القوى والأسس", time: "شرح خارجي", grade: "1", href: "https://docs.google.com/document/d/1ZyYTFJerF963Q3KEc1wj-SI0ZzsGsHvklVKdaZ5gRWs/edit?usp=drivesdk", external: true },
  { id: "periodic-function", slug: "periodic-function", title: "شرح درس الدالة الدورية", unit: "الدالة الحقيقية", time: "شرح جديد", grade: "2", href: "/grade/2/lessons/periodic-function" },
];

export const getGrade = (id: string | undefined) => grades.find((grade) => grade.id === id) ?? grades[0];
export const getLesson = (gradeId: string, slug: string) => lessons.find((lesson) => lesson.grade === gradeId && lesson.slug === slug);
