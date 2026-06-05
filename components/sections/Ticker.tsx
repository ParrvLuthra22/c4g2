const items = [
  'Meta Ads Setup', 'Google Ads Management', 'AI WhatsApp Follow-Up',
  'CRM Pipeline', 'Reporting Dashboard', 'Front Desk Training',
  'Lead Recovery System', 'Full Documentation', 'Video Walkthrough',
  '30-Day Support', 'Complete Handoff', '₹50K Guarantee',
]

export default function Ticker() {
  const doubled = [...items, ...items]

  return (
    <div className="bg-teal py-3.5 overflow-hidden relative z-10">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-clash text-[0.68rem] font-bold tracking-[1.8px] uppercase text-white inline-flex items-center gap-3.5"
          >
            {item}
            <span className="opacity-40 text-[0.4rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
