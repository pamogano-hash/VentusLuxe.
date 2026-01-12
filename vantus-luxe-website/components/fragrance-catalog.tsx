import { FragranceCard } from "@/components/fragrance-card"

const fragrances = [
  {
    name: "Rose",
    family: "Floral",
    description: "A timeless floral classic—soft, romantic, and elegant.",
    color: "#F4E1E1",
  },
  {
    name: "Lavender",
    family: "Floral",
    description: "Relaxing and soothing. Ideal for sleep and calm spaces.",
    color: "#E6E0F0",
  },
  {
    name: "Sakura",
    family: "Floral",
    description: "Light, airy, and subtly sweet.",
    color: "#FCE4EC",
  },
  {
    name: "Lily Flower",
    family: "Floral",
    description: "A clean, white-floral scent with delicate sweetness.",
    color: "#F5F5F0",
  },
  {
    name: "Orange",
    family: "Citrus & Fresh",
    description: "Bright, juicy, and mood-boosting.",
    color: "#FFE8D6",
  },
  {
    name: "Mint Leaf",
    family: "Citrus & Fresh",
    description: "Refreshing, herbal, and crisp.",
    color: "#E0F2E9",
  },
  {
    name: "Deep Ocean",
    family: "Citrus & Fresh",
    description: "Cool, aquatic, and ocean-fresh.",
    color: "#E0EEF5",
  },
  {
    name: "White Tea",
    family: "Earthy & Botanical",
    description: "Calm, elegant, spa-like herbal freshness.",
    color: "#F0EDE8",
  },
  {
    name: "Sandalwood",
    family: "Earthy & Botanical",
    description: "Warm, woody, and comforting.",
    color: "#E8DDD4",
  },
  {
    name: "Freesia",
    family: "Sweet & Exotic",
    description: "Light, sweet, and uplifting.",
    color: "#FFF5E6",
  },
  {
    name: "Jasmine",
    family: "Sweet & Exotic",
    description: "Rich, sensual, and exotic.",
    color: "#FDF5E6",
  },
  {
    name: "Vanilla",
    family: "Sweet & Exotic",
    description: "Warm, creamy, and comforting.",
    color: "#FBF3E4",
  },
]

export function FragranceCatalog() {
  return (
    <section className="bg-[#FDFCFA] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.3em] text-[#C9A962]">
            The Collection
          </span>
          <h2 className="font-serif text-3xl font-light text-[#1A1A1A] md:text-4xl lg:text-5xl">Our Fragrances</h2>
          <div className="mx-auto mt-6 h-px w-24 bg-[#C9A962]" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {fragrances.map((fragrance) => (
            <FragranceCard key={fragrance.name} {...fragrance} />
          ))}
        </div>
      </div>
    </section>
  )
}
