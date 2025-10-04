import { CheckCircle2 } from "lucide-react"

export function AboutSection() {
  const benefits = [
    {
      title: "Save Money",
      description: "Cars are often 20–40% cheaper when imported directly compared to local dealerships.",
    },
    {
      title: "Wider Selection",
      description:
        "Access thousands of vehicles, from fuel-efficient compacts to luxury SUVs—not just what's available in Nairobi yards.",
    },
    {
      title: "Verified Quality",
      description: "Every car is pre-inspected and certified before shipping, so you know its exact condition.",
    },
    {
      title: "Transparency",
      description: "No hidden costs. You see the full price breakdown from purchase to clearance.",
    },
    {
      title: "Peace of Mind",
      description: "Avoid fake mileages, accident cover-ups, and inflated prices common in the local market.",
    },
  ]

  return (
    <section id="about" className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              What We Do & Why Import
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-8" />
          </div>

          {/* Main Content */}
          <div className="bg-card rounded-2xl shadow-xl p-8 md:p-12 mb-12 border border-border/50">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6 text-pretty">
              At <span className="font-semibold text-foreground">Wilphil Imports</span>, we specialize in helping
              Kenyans import high-quality vehicles directly from Japan and other trusted global markets. Our service
              covers everything: car sourcing, inspection, purchase, shipping, customs clearance, and final
              registration.
            </p>
            <p className="text-lg md:text-xl text-foreground font-medium text-pretty">
              You choose the car, and we handle the rest.
            </p>
          </div>

          {/* Why Import Section */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              Why import instead of buying locally?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 shadow-lg border border-border/50 hover:shadow-xl transition-all hover:scale-105 hover:border-secondary/50"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg text-foreground mb-2">{benefit.title}</h4>
                      <p className="text-muted-foreground leading-relaxed text-pretty">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Promise */}
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-10 text-center shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Promise</h3>
            <p className="text-lg md:text-xl text-white/95 leading-relaxed text-balance">
              We make importing your car as easy as buying locally—only smarter, cheaper, and safer.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
