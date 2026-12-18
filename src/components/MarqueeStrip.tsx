const MARQUEE_PHRASES = [
  'توصيل لكل العراق',
  'قطع تناسب كل بيت',
  'سيراميك وفخار بلمسة دافئة',
  'أقمشة كتان ومناشف قطنية',
  'تغليف أنيق وآمن لكل طلب',
  'نموذج عرض تجريبي محلي',
];

export function MarqueeStrip() {
  return (
    <div className="marquee-wrapper overflow-hidden border-y border-[#6B4F3A]/15 bg-[#6B4F3A] py-3.5 text-[#FAF3EA]">
      <div className="animate-marquee-rtl flex items-center">
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex shrink-0 items-center">
            {MARQUEE_PHRASES.map((phrase, idx) => (
              <div
                key={`${loopIndex}-${idx}`}
                className="flex shrink-0 items-center gap-6 px-5 text-sm font-medium whitespace-nowrap sm:text-base"
              >
                <span>{phrase}</span>
                <span
                  aria-hidden="true"
                  className="text-[#C8A055]"
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
