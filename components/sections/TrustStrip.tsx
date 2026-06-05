const items = [
  'Dermatology Clinics',
  'Hair Transplant',
  'Plastic Surgery',
  'Skin Clinics',
  'Ayurveda',
  'Chiropractors',
  'Wellness Hospitals',
]

export default function TrustStrip() {
  return (
    <div className="bg-c1 py-5 border-b border-white/[0.06]">
      <div className="max-w-[1080px] mx-auto px-5">
        <p className="font-clash text-[0.55rem] font-bold tracking-[2.5px] uppercase text-white/20 text-center mb-3">
          Specialties We Build For
        </p>
        <div className="flex items-center justify-center flex-wrap gap-x-7 gap-y-2.5">
          {items.map((item, i) => (
            <span
              key={i}
              className="font-sans text-[0.7rem] font-medium text-white/28 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal opacity-60" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
