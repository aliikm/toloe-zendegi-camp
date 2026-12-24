export const metadata = {
  title: "حفظ حریم خصوصی | طلوع زندگی",
  description:
    "سیاست‌های محرمانگی اطلاعات و حفظ حریم خصوصی مراجعان در مرکز طلوع زندگی.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">سیاست حفظ حریم خصوصی</h1>

      <p className="text-gray-700 leading-relaxed mb-4">
        مرکز طلوع زندگی متعهد به حفظ محرمانگی و امنیت کامل اطلاعات فردی و تماس
        مراجعان محترم است.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-3">
        محرمانگی اطلاعات مراجعان
      </h2>
      <p className="text-gray-700 leading-relaxed">
        تمامی اطلاعات درمانی، مشاوره‌ای و سوابق پرونده‌ها مطابق با استانداردهای
        نظام روانشناسی و حقوق پزشکی به صورت کاملاً محرمانه نگهداری شده و در
        اختیار هیچ سازمان یا شخص ثالثی قرار نخواهد گرفت.
      </p>
    </main>
  );
}
