const items = [
  'Plug & Play System',
  'No Agency Needed',
  '100% Money Back Guarantee',
  '₹249 One-Time Only',
  'Instant Download',
  'Get Patients This Week',
]

export default function Ticker() {
  const doubled = [...items, ...items]
  return (
    <div className="bg-teal py-3 overflow-hidden relative z-10">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-display text-[0.68rem] font-bold tracking-[0.12em] uppercase text-white inline-flex items-center gap-3.5"
          >
            {item}
            <span className="opacity-50 text-[0.35rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
