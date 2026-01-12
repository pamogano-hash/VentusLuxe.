import { Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] px-6 py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h3 className="font-serif text-2xl font-light text-[#FDFCFA]">Vantus Luxe</h3>
        <div className="mx-auto my-6 h-px w-16 bg-[#C9A962]" />
        <div className="flex items-center justify-center gap-2 text-[#A3A3A3] transition-colors hover:text-[#C9A962]">
          <Instagram className="h-5 w-5" />
          <a
            href="https://instagram.com/vantus_luxe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm tracking-wide"
          >
            @vantus_luxe
          </a>
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#666666]">Handcrafted in South Africa</p>
        <p className="mt-8 text-xs text-[#4A4A4A]">© {new Date().getFullYear()} Vantus Luxe. All rights reserved.</p>
      </div>
    </footer>
  )
}
