import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-midnight via-lagoon to-wave">
      <div className="max-w-3xl w-full bg-sand/95 shadow-2xl rounded-[2.5rem] overflow-hidden border border-white/30">
        <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr]">
          <div className="relative p-10">
            <div className="absolute inset-0 opacity-10">
              <Image
                src="https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=800&q=80"
                alt="Digital marketing"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="relative space-y-6">
              <div className="inline-flex items-center gap-2 bg-sunrise/10 border border-sunrise/40 text-sunrise px-4 py-2 rounded-full text-sm font-medium">
                <span>حلول تسويق متكاملة</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold text-midnight leading-tight">
                نمّي علامتك التجارية مع
                <span className="text-wave ml-2">Aurum Digital</span>
              </h1>
              <p className="text-lg text-wave/80 leading-relaxed">
                نصمم استراتيجيات مدروسة، ونطلق حملات مؤثرة، ونتابع التحليل لحظة بلحظة
                لضمان تحقيق أهدافك التسويقية بدقة وفعالية.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "إدارة الحملات الإعلانية",
                  "التسويق بالمحتوى",
                  "التحليلات والأتمتة"
                ].map((item) => (
                  <span
                    key={item}
                    className="bg-white/80 text-midnight px-4 py-2 rounded-full text-sm font-medium shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-5 pt-4">
                <div className="flex -space-x-4 rtl:space-x-reverse">
                  {[1, 2, 3].map((idx) => (
                    <Image
                      key={idx}
                      src={`https://i.pravatar.cc/120?img=${idx + 20}`}
                      alt="Client avatar"
                      width={48}
                      height={48}
                      className="rounded-full border-2 border-sand shadow-md"
                    />
                  ))}
                </div>
                <div className="text-sm text-wave/80 leading-snug">
                  <strong className="block text-midnight">+120 شريك نجاح</strong>
                  نتائج قابلة للقياس خلال 90 يوماً فقط.
                </div>
              </div>
            </div>
          </div>
          <aside className="relative bg-midnight text-sand p-10 flex flex-col justify-between">
            <div className="absolute inset-0 opacity-40">
              <Image
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
                alt="Marketing dashboard"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative space-y-8">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.35em] text-sand/70">
                  حملة الربع الثالث
                </p>
                <h2 className="text-3xl font-semibold leading-snug">
                  اكتشف القوة الحقيقية للتحول الرقمي
                </h2>
              </div>
              <div className="grid gap-4 text-sm">
                <div className="bg-white/10 border border-white/20 rounded-3xl p-5 backdrop-blur">
                  <p className="text-xs text-sand/70">معدل التفاعل</p>
                  <p className="text-2xl font-semibold">+184%</p>
                  <p className="text-xs text-sand/70 mt-1">خلال آخر 30 يوماً</p>
                </div>
                <div className="bg-white/10 border border-white/20 rounded-3xl p-5 backdrop-blur">
                  <p className="text-xs text-sand/70">نسبة التحويل</p>
                  <p className="text-2xl font-semibold">12.6%</p>
                  <p className="text-xs text-sand/70 mt-1">زيادة مستمرة بفضل التحسينات</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <button className="w-full bg-sunrise text-midnight font-semibold text-base py-4 rounded-full shadow-lg shadow-sunrise/30 transition-transform duration-300 hover:-translate-y-1">
                احجز استشارة مجانية الآن
              </button>
              <p className="text-xs text-sand/70 text-center mt-3">
                مواعيد محدودة هذا الشهر - احجز مكانك الآن
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
