"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GoldDivider, GlowOrb } from "@/components/ui-elements"
import { Send, MessageSquare, Clock, Mail } from "lucide-react"
import { useState } from "react"

const projectTypes = [
  "Short-form (Reels/TikTok/Shorts)",
  "Long-form (YouTube)",
  "Commercial/Brand Video",
  "Cinematic/Music Video",
  "Other",
]

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-16 px-6 overflow-hidden">
          <GlowOrb variant="gold" className="w-[300px] h-[300px] -top-20 left-1/3" />
          <GlowOrb variant="cyan" className="w-[200px] h-[200px] top-40 -right-20 opacity-50" />
          
          <div className="max-w-4xl mx-auto relative text-center">
            <span className="inline-block px-4 py-1 border border-accent/30 bg-accent/5 text-accent text-xs font-mono font-semibold tracking-[0.3em] uppercase mb-4">
              {"Let's Connect"}
            </span>

            <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-[0.1em] uppercase mb-3">
              <span className="text-primary text-glow-gold-strong">Get in</span>{" "}
              <span className="text-foreground text-glow-gold">Touch</span>
            </h1>

            <GoldDivider className="my-6 max-w-md mx-auto" />

            <p className="text-sm font-light tracking-wider text-foreground/55 max-w-lg mx-auto">
              {"Ready to bring your vision to life? Tell me about your project and I'll get back to you within 24 hours."}
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="px-6 pb-8">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-4">
            <InfoCard
              icon={<MessageSquare className="w-5 h-5 text-primary" />}
              title="Quick Response"
              description="Usually within 2-4 hours"
            />
            <InfoCard
              icon={<Clock className="w-5 h-5 text-primary" />}
              title="Availability"
              description="Mon - Sat, Flexible hours"
            />
            <InfoCard
              icon={<Mail className="w-5 h-5 text-primary" />}
              title="Direct Contact"
              description="Professional communication"
            />
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-12 px-6">
          <div className="max-w-2xl mx-auto">
            {isSubmitted ? (
              <div className="text-center py-16 px-6 bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-primary/20 rounded-sm">
                <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-6">
                  <Send className="w-7 h-7 text-primary" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-3">Message Sent!</h2>
                <p className="text-foreground/60 mb-6">
                  {"Thank you for reaching out. I'll review your project details and get back to you within 24 hours."}
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormState({
                      name: "",
                      email: "",
                      projectType: "",
                      budget: "",
                      timeline: "",
                      message: "",
                    })
                  }}
                  className="px-6 py-2 border border-primary/30 text-foreground font-mono text-xs font-semibold tracking-widest uppercase transition-all hover:border-primary/60 hover:bg-primary/5"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono font-semibold tracking-wider uppercase text-foreground/70 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input border border-primary/10 rounded-sm text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:border-primary/40 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-mono font-semibold tracking-wider uppercase text-foreground/70 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input border border-primary/10 rounded-sm text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:border-primary/40 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <label htmlFor="projectType" className="block text-xs font-mono font-semibold tracking-wider uppercase text-foreground/70 mb-2">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formState.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-primary/10 rounded-sm text-foreground text-sm focus:outline-none focus:border-primary/40 transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select a project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Budget */}
                  <div>
                    <label htmlFor="budget" className="block text-xs font-mono font-semibold tracking-wider uppercase text-foreground/70 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formState.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-input border border-primary/10 rounded-sm text-foreground text-sm focus:outline-none focus:border-primary/40 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select budget</option>
                      <option value="under-100">Under $100</option>
                      <option value="100-300">$100 - $300</option>
                      <option value="300-500">$300 - $500</option>
                      <option value="500+">$500+</option>
                    </select>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label htmlFor="timeline" className="block text-xs font-mono font-semibold tracking-wider uppercase text-foreground/70 mb-2">
                      Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formState.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-input border border-primary/10 rounded-sm text-foreground text-sm focus:outline-none focus:border-primary/40 transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select timeline</option>
                      <option value="asap">ASAP (Rush)</option>
                      <option value="1-3-days">1-3 days</option>
                      <option value="1-week">Within a week</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono font-semibold tracking-wider uppercase text-foreground/70 mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-input border border-primary/10 rounded-sm text-foreground text-sm placeholder:text-foreground/30 focus:outline-none focus:border-primary/40 transition-colors resize-none"
                    placeholder="Tell me about your project, style preferences, reference videos, and any specific requirements..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-primary-foreground font-mono text-sm font-semibold tracking-widest uppercase transition-all hover:bg-primary/90 shadow-[0_0_30px_rgba(212,175,55,0.3)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function InfoCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-primary/10 rounded-sm">
      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-medium text-foreground text-sm">{title}</h3>
        <p className="text-xs text-foreground/50">{description}</p>
      </div>
    </div>
  )
}
