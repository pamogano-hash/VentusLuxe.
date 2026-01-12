export function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center bg-[#FDFCFA] px-6 py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5] to-[#FDFCFA]" />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-block">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-[#C9A962]">Premium Candles</span>
        </div>
        <h1 className="font-serif text-4xl font-light tracking-tight text-[#1A1A1A] md:text-6xl lg:text-7xl text-balance">
          Vantus Luxe
          <span className="mt-2 block text-3xl md:text-4xl lg:text-5xl">Fragrance Catalog</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#666666] md:text-xl">
          Discover our curated collection of premium candle scents
        </p>
        <div className="mt-12 flex items-center justify-center gap-2">
          <div className="h-px w-12 bg-[#C9A962]" />
          <div className="h-1.5 w-1.5 rotate-45 bg-[#C9A962]" />
          <div className="h-px w-12 bg-[#C9A962]" />
        </div>
      </div>
    </section>
  )
}
