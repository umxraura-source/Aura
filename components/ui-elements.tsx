import { cn } from "@/lib/utils"

interface GoldDividerProps {
  className?: string
}

export function GoldDivider({ className }: GoldDividerProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/60 to-primary/30" />
      <div className="w-1.5 h-1.5 bg-primary rotate-45 shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-primary/60 to-primary/30" />
    </div>
  )
}

interface SectionCardProps {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
  className?: string
  fullWidth?: boolean
}

export function SectionCard({ icon, title, children, className, fullWidth }: SectionCardProps) {
  return (
    <div className={cn(
      "relative bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-primary/10 rounded-sm p-6 transition-colors hover:border-primary/25",
      fullWidth && "col-span-full",
      className
    )}>
      {/* Top highlight line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-sm shadow-[0_0_10px_rgba(212,175,55,0.1)]">
          {icon}
        </div>
        <h3 className="font-mono text-xs font-bold tracking-[0.25em] uppercase text-primary text-glow-gold">
          {title}
        </h3>
      </div>

      {children}
    </div>
  )
}

interface ServiceItemProps {
  children: React.ReactNode
}

export function ServiceItem({ children }: ServiceItemProps) {
  return (
    <li className="flex items-start gap-3 text-sm text-foreground/75 leading-relaxed">
      <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0 mt-2 dot-cyan" />
      {children}
    </li>
  )
}

interface GlowOrbProps {
  variant: "gold" | "cyan"
  className?: string
}

export function GlowOrb({ variant, className }: GlowOrbProps) {
  return (
    <div 
      className={cn(
        "absolute rounded-full pointer-events-none blur-[80px]",
        variant === "gold" ? "bg-primary/10" : "bg-accent/10",
        className
      )}
    />
  )
}
