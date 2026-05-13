import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GoldDivider, SectionCard, ServiceItem, GlowOrb } from "@/components/ui-elements"
import { Film, Zap, Wrench, CreditCard, Star, Rocket, Eye, Handshake } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-20 px-6 overflow-hidden">
          {/* Background Elements */}
          <GlowOrb variant="gold" className="w-[400px] h-[400px] -top-40 -left-20" />
          <GlowOrb variant="cyan" className="w-[300px] h-[300px] bottom-20 -right-20 opacity-60" />
          
          <div className="max-w-4xl mx-auto relative">
            {/* Top Bar */}
            <div className="flex justify-between items-center mb-12">
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] uppercase text-primary/60">
                Freelance Professional
              </span>
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/70" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary/35" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary/35" />
              </div>
              <span className="font-mono text-[10px] font-semibold tracking-[0.3em] uppercase text-primary/60">
                Est. Portfolio 2024
              </span>
            </div>

            {/* Name Badge */}
            <div className="text-center mb-2">
              <span className="inline-block px-5 py-1.5 border border-accent/30 bg-accent/5 text-accent text-xs font-mono font-semibold tracking-[0.5em] uppercase">
                U &nbsp; M &nbsp; A &nbsp; R
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-center mb-3">
              <span className="font-serif text-5xl md:text-7xl font-bold tracking-[0.1em] uppercase leading-none">
                <span className="text-primary text-glow-gold-strong">Video</span>{" "}
                <span className="text-white text-glow-gold">Editing</span>
                <br />
                <span className="text-white text-glow-gold">Services</span>
              </span>
            </h1>

            <GoldDivider className="my-6" />

            {/* Subtitle */}
            <p className="text-center font-sans text-sm font-light tracking-[0.2em] uppercase text-foreground/55 mb-12">
              Professional Content Editing for Brands &amp; Creators
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/portfolio"
                className="px-8 py-3 bg-primary text-primary-foreground font-mono text-xs font-semibold tracking-widest uppercase transition-all hover:bg-primary/90 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              >
                View Portfolio
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 border border-primary/30 text-foreground font-mono text-xs font-semibold tracking-widest uppercase transition-all hover:border-primary/60 hover:bg-primary/5"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-6 relative">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-5">
              {/* Editing Services */}
              <SectionCard icon={<Film className="w-4 h-4 text-primary" />} title="Editing Services">
                <ul className="flex flex-col gap-2">
                  <ServiceItem>Short-form content (Reels, TikTok, Shorts)</ServiceItem>
                  <ServiceItem>Long-form videos (YouTube, business content)</ServiceItem>
                  <ServiceItem>Cinematic edits</ServiceItem>
                  <ServiceItem>Motion graphics &amp; transitions</ServiceItem>
                  <ServiceItem>Color grading &amp; sound design</ServiceItem>
                </ul>
              </SectionCard>

              {/* Turnaround Time */}
              <SectionCard icon={<Zap className="w-4 h-4 text-primary" />} title="Turnaround Time">
                <ul className="flex flex-col gap-2">
                  <ServiceItem>30-60 sec videos: 3-5 hours</ServiceItem>
                  <ServiceItem>1-5 min videos: 5-9 hours</ServiceItem>
                  <ServiceItem>Fast delivery available on request</ServiceItem>
                </ul>
              </SectionCard>

              {/* Tools & Software */}
              <SectionCard icon={<Wrench className="w-4 h-4 text-primary" />} title="Tools & Software">
                <ul className="flex flex-col gap-2">
                  <ServiceItem>Adobe Premiere Pro</ServiceItem>
                  <ServiceItem>After Effects</ServiceItem>
                  <ServiceItem>CapCut (advanced editing)</ServiceItem>
                  <ServiceItem>AI tools for enhancement</ServiceItem>
                </ul>
              </SectionCard>

              {/* Payment Methods */}
              <SectionCard icon={<CreditCard className="w-4 h-4 text-primary" />} title="Payment Methods">
                <ul className="flex flex-col gap-2">
                  <ServiceItem>Crypto (USDT, BTC, ETH)</ServiceItem>
                  <ServiceItem>Secure &amp; flexible payments</ServiceItem>
                </ul>
              </SectionCard>

              {/* Why Choose Me */}
              <SectionCard 
                icon={<Star className="w-4 h-4 text-primary" />} 
                title="Why Choose Me"
                fullWidth
              >
                <div className="grid grid-cols-2 md:grid-cols-4">
                  <WhyItem icon={<Rocket className="w-5 h-5 text-primary" />} label="Fast & Reliable Delivery" />
                  <WhyItem icon={<Film className="w-5 h-5 text-primary" />} label="High-Quality Cinematic Edits" border />
                  <WhyItem icon={<Eye className="w-5 h-5 text-primary" />} label="Attention to Detail" border />
                  <WhyItem icon={<Handshake className="w-5 h-5 text-primary" />} label="Client-Focused Revisions" />
                </div>
              </SectionCard>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function WhyItem({ icon, label, border }: { icon: React.ReactNode; label: string; border?: boolean }) {
  return (
    <div className={`flex flex-col items-center text-center gap-2 py-4 px-3 ${border ? "md:border-x border-primary/10" : ""}`}>
      {icon}
      <span className="text-xs font-medium text-foreground/70 leading-tight">{label}</span>
    </div>
  )
}
