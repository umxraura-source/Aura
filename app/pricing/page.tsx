import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GoldDivider, GlowOrb, ServiceItem } from "@/components/ui-elements"
import { Check, Zap, Star, Crown } from "lucide-react"
import Link from "next/link"

const pricingPlans = [
  {
    name: "Basic",
    description: "Perfect for short-form content",
    price: "Starting at $50",
    icon: Zap,
    features: [
      "Up to 60 seconds",
      "Basic cuts & transitions",
      "Background music",
      "1 revision round",
      "3-5 hour delivery",
    ],
    popular: false,
  },
  {
    name: "Standard",
    description: "Ideal for YouTube & brand content",
    price: "Starting at $150",
    icon: Star,
    features: [
      "Up to 5 minutes",
      "Advanced transitions",
      "Color grading",
      "Sound design",
      "Motion text",
      "2 revision rounds",
      "5-9 hour delivery",
    ],
    popular: true,
  },
  {
    name: "Premium",
    description: "Full cinematic production",
    price: "Starting at $350",
    icon: Crown,
    features: [
      "Up to 15 minutes",
      "Cinematic editing",
      "Advanced motion graphics",
      "Professional color grading",
      "Custom sound design",
      "Unlimited revisions",
      "Priority delivery",
      "Source files included",
    ],
    popular: false,
  },
]

const addOns = [
  { name: "Rush Delivery", description: "50% faster turnaround", price: "+30%" },
  { name: "Extra Revision", description: "Additional revision round", price: "+$25" },
  { name: "Subtitles/Captions", description: "Hardcoded or soft subs", price: "+$20" },
  { name: "Thumbnail Design", description: "Custom video thumbnail", price: "+$15" },
]

export default function PricingPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-16 px-6 overflow-hidden">
          <GlowOrb variant="gold" className="w-[300px] h-[300px] -top-20 right-1/4" />
          <GlowOrb variant="cyan" className="w-[200px] h-[200px] top-60 -left-10 opacity-50" />
          
          <div className="max-w-4xl mx-auto relative text-center">
            <span className="inline-block px-4 py-1 border border-accent/30 bg-accent/5 text-accent text-xs font-mono font-semibold tracking-[0.3em] uppercase mb-4">
              Transparent Pricing
            </span>

            <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-[0.1em] uppercase mb-3">
              <span className="text-primary text-glow-gold-strong">Pricing</span>{" "}
              <span className="text-foreground text-glow-gold">Plans</span>
            </h1>

            <GoldDivider className="my-6 max-w-md mx-auto" />

            <p className="text-sm font-light tracking-wider text-foreground/55 max-w-lg mx-auto">
              Choose the package that fits your project needs. Custom quotes available for larger projects.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-12 px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </section>

        {/* Add-ons Section */}
        <section className="py-16 px-6 bg-card/30">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-wider uppercase text-foreground mb-2">
                Add-ons
              </h2>
              <p className="text-sm text-foreground/50">Enhance your package with these options</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {addOns.map((addon) => (
                <div
                  key={addon.name}
                  className="flex items-center justify-between p-4 bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-primary/10 rounded-sm"
                >
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{addon.name}</h3>
                    <p className="text-xs text-foreground/50">{addon.description}</p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-primary">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-16 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-wider uppercase text-foreground mb-6">
              Payment Methods
            </h2>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <span className="px-4 py-2 border border-primary/20 bg-primary/5 text-foreground/70 text-sm font-mono">
                USDT
              </span>
              <span className="px-4 py-2 border border-primary/20 bg-primary/5 text-foreground/70 text-sm font-mono">
                BTC
              </span>
              <span className="px-4 py-2 border border-primary/20 bg-primary/5 text-foreground/70 text-sm font-mono">
                ETH
              </span>
            </div>

            <p className="text-sm text-foreground/50 mb-8">
              Secure cryptocurrency payments accepted. Contact for other payment options.
            </p>

            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground font-mono text-xs font-semibold tracking-widest uppercase transition-all hover:bg-primary/90 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
            >
              Get a Quote
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

interface PricingPlan {
  name: string
  description: string
  price: string
  icon: React.ComponentType<{ className?: string }>
  features: string[]
  popular: boolean
}

function PricingCard({ plan }: { plan: PricingPlan }) {
  const Icon = plan.icon
  
  return (
    <div className={`relative bg-gradient-to-br from-white/[0.03] to-white/[0.01] border rounded-sm overflow-hidden transition-all ${
      plan.popular 
        ? "border-primary/40 shadow-[0_0_40px_rgba(212,175,55,0.15)]" 
        : "border-primary/10 hover:border-primary/25"
    }`}>
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute top-0 left-0 right-0 bg-primary py-1 text-center">
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-primary-foreground">
            Most Popular
          </span>
        </div>
      )}

      {/* Top highlight line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className={`p-6 ${plan.popular ? "pt-10" : ""}`}>
        {/* Icon & Name */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-mono text-sm font-bold tracking-wider uppercase text-primary">
              {plan.name}
            </h3>
            <p className="text-xs text-foreground/50">{plan.description}</p>
          </div>
        </div>

        {/* Price */}
        <div className="mb-6">
          <span className="font-serif text-3xl font-bold text-foreground">{plan.price}</span>
        </div>

        {/* Features */}
        <ul className="flex flex-col gap-3 mb-6">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-foreground/70">
              <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          href="/contact"
          className={`block w-full py-3 text-center font-mono text-xs font-semibold tracking-widest uppercase transition-all ${
            plan.popular
              ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              : "border border-primary/30 text-foreground hover:border-primary/60 hover:bg-primary/5"
          }`}
        >
          Get Started
        </Link>
      </div>
    </div>
  )
}
