import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-card/50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Quote Section */}
        <div className="text-center mb-8">
          <p className="font-serif text-2xl font-light italic text-foreground/85 text-glow-gold">
            {"Let's bring your "}
            <em className="text-primary text-glow-gold-strong not-italic">vision</em>
            {" to life."}
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/40 to-primary/20" />
          <div className="w-1.5 h-1.5 bg-primary rotate-45 shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-primary/40 to-primary/20" />
        </div>

        {/* Links & Info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-foreground/50 hover:text-primary text-xs font-mono tracking-widest uppercase transition-colors">
              Home
            </Link>
            <Link href="/portfolio" className="text-foreground/50 hover:text-primary text-xs font-mono tracking-widest uppercase transition-colors">
              Portfolio
            </Link>
            <Link href="/pricing" className="text-foreground/50 hover:text-primary text-xs font-mono tracking-widest uppercase transition-colors">
              Pricing
            </Link>
            <Link href="/contact" className="text-foreground/50 hover:text-primary text-xs font-mono tracking-widest uppercase transition-colors">
              Contact
            </Link>
          </div>

          <p className="text-xs font-mono tracking-[0.3em] text-foreground/25 uppercase text-center">
            Umar &bull; Video Editor &bull; Cinematic &bull; Creative &bull; Professional
          </p>
        </div>
      </div>
    </footer>
  )
}
