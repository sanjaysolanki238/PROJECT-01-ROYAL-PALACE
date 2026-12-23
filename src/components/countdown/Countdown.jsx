export default function Countdown({ countdown }) {
  const items = [
    ['Days', countdown.days],
    ['Hours', countdown.hours],
    ['Minutes', countdown.minutes],
    ['Seconds', countdown.seconds],
  ];

  return (
    <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto">
      {items.map(([label, val]) => (
        <div
          key={label}
          className="rounded-xl border border-amber-300/30 bg-gradient-to-b from-[#2A0D15]/90 to-[#120508]/95 py-3.5 px-2 shadow-xl"
        >
          <div
            className="text-2xl sm:text-3xl font-bold text-amber-200"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {String(val).padStart(2, '0')}
          </div>
          <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-amber-100/65 mt-1">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
