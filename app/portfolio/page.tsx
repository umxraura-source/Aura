import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GoldDivider, GlowOrb } from "@/components/ui-elements"
import { Play, ExternalLink } from "lucide-react"
import Link from "next/link"

const portfolioItems = [
  {
    id: 1,
    title: "Brand Launch Video",
    category: "Commercial",
    description: "Cinematic product reveal with dynamic motion graphics",
    duration: "2:30",
    thumbnail: "/portfolio/brand-launch.jpg",
  },
  {
    id: 2,
    title: "Travel Vlog Edit",
    category: "YouTube",
    description: "Fast-paced travel montage with color grading",
    duration: "8:45",
    thumbnail: "/portfolio/travel-vlog.jpg",
  },
  {
    id: 3,
    title: "Product Showcase",
    category: "Short-form",
    description: "Instagram Reel with smooth transitions",
    duration: "0:45",
    thumbnail: "/portfolio/product-showcase.jpg",
  },
  {
    id: 4,
    title: "Music Video",
    category: "Cinematic",
    description: "Narrative-driven visuals with advanced color grading",
    duration: "4:20",
    thumbnail: "/portfolio/music-video.jpg",
  },
  {
    id: 5,
    title: "Corporate Promo",
    category: "Commercial",
    description: "Professional business video with motion text",
    duration: "1:30",
    thumbnail: "/portfolio/corporate-promo.jpg",
  },
  {
    id: 6,
    title: "Tutorial Series",
    category: "YouTube",
    description: "Educational content with clean graphics",
    duration: "12:00",
    thumbnail: "/portfolio/tutorial-series.jpg",
  },
]

const categories = ["All", "Commercial", "YouTube", "Short-form", "Cinematic"]

export default function PortfolioPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-16 px-6 overflow-hidden">
          <GlowOrb variant="gold" className="w-[300px] h-[300px] -top-20 left-1/4" />
          <GlowOrb variant="cyan" className="w-[200px] h-[200px] top-40 -right-10 opacity-50" />
          
          <div className="max-w-4xl mx-auto relative text-center">
            {/* Badge */}
            <span className="inline-block px-4 py-1 border border-accent/30 bg-accent/5 text-accent text-xs font-mono font-semibold tracking-[0.3em] uppercase mb-4">
              My Work
            </span>

            <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-[0.1em] uppercase mb-3">
              <span className="text-primary text-glow-gold-strong">Portfolio</span>
            </h1>

            <GoldDivider className="my-6 max-w-md mx-auto" />

            <p className="text-sm font-light tracking-wider text-foreground/55 max-w-lg mx-auto">
              A showcase of my recent video editing projects across various styles and platforms
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="px-6 pb-8">
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-4 py-2 text-xs font-mono font-semibold tracking-widest uppercase transition-all ${
                  index === 0
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                    : "border border-primary/20 text-foreground/60 hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-12 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-serif text-2xl font-light italic text-foreground/85 mb-6">
              {"Interested in working together?"}
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground font-mono text-xs font-semibold tracking-widest uppercase transition-all hover:bg-primary/90 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
            >
              Start a Project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

interface PortfolioItem {
  id: number
  title: string
  category: string
  description: string
  duration: string
  thumbnail: string
}

function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <div className="group relative bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-primary/10 rounded-sm overflow-hidden transition-all hover:border-primary/25">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-muted overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
          <Play className="w-12 h-12 text-white/30" />
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center transition-transform hover:scale-110 shadow-[0_0_20px_rgba(212,175,55,0.5)]">
            <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
          </button>
          <button className="w-10 h-10 rounded-full border border-foreground/30 flex items-center justify-center transition-all hover:border-foreground/60 hover:bg-foreground/10">
            <ExternalLink className="w-4 h-4 text-foreground" />
          </button>
        </div>

        {/* Duration Badge */}
        <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-background/90 text-foreground text-xs font-mono">
          {item.duration}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono font-semibold tracking-widest uppercase text-accent">
            {item.category}
          </span>
        </div>
        <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
          {item.title}
        </h3>
        <p className="text-xs text-foreground/50 leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  )
}
