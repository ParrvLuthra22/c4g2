const items = [
  'Meta Ads',
  'Google Ads',
  'WhatsApp Automation',
  'CRM Setup',
  'Receptionist Scripts',
  'Lead Tracking',
]

export default function TrustStrip() {
  return (
    <div className="bg-dark2 py-4 border-b border-white/[0.06] px-5">
      <div className="max-w-[1080px] mx-auto flex items-center justify-center flex-wrap gap-x-7 gap-y-2">
        {items.map((item, i) => (
          <div
            key={i}
            className="font-display text-[0.62rem] font-bold tracking-[0.15em] uppercase text-white/30 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal opacity-60" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
