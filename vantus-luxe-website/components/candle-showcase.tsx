import Image from "next/image"

export function CandleShowcase() {
  return (
    <section className="bg-[#FAF8F5] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.3em] text-[#C9A962]">
            Our Candles
          </span>
          <h2 className="font-serif text-3xl font-light text-[#1A1A1A] md:text-4xl lg:text-5xl">
            Elegant Artistry in Glass
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-[#C9A962]" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-xl">
            <div className="aspect-[3/4] relative">
              <Image
                src="/images/e6566499-40c8-4e7b-80b7-2e3c4f97ab14.jpeg"
                alt="Champagne coupe style candle with gold glitter base on silk with pearls"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="font-serif text-xl text-[#1A1A1A]">Champagne Coupe Collection</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                Elegant glassware-inspired candles featuring a stunning gold glitter base, crafted for luxury
                celebrations and sophisticated spaces.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-xl">
            <div className="aspect-[3/4] relative">
              <Image
                src="/images/d3f5ef28-410b-489e-b3a5-c9d3f5726119.jpeg"
                alt="Ribbed glass pedestal candle with citrus garnish and red ribbon bow"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="font-serif text-xl text-[#1A1A1A]">Artisan Glass Pedestal</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                Hand-decorated ribbed glass candles on elegant pedestals, adorned with botanical garnishes for a truly
                bespoke experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
