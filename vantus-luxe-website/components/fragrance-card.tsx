interface FragranceCardProps {
  name: string
  family: string
  description: string
  color: string
}

export function FragranceCard({ name, family, description, color }: FragranceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-[#E8E4DE] bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#C9A962] hover:shadow-lg">
      <div
        className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105"
        style={{ backgroundColor: color }}
      >
        <div className="h-8 w-8 rounded-full bg-white/40" />
      </div>
      <div className="text-center">
        <span className="mb-2 inline-block text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A962]">
          {family}
        </span>
        <h3 className="mb-3 font-serif text-xl font-medium text-[#1A1A1A]">{name}</h3>
        <p className="text-sm leading-relaxed text-[#666666]">{description}</p>
      </div>
      <div className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#C9A962] transition-transform duration-300 group-hover:scale-x-100" />
    </div>
  )
}
