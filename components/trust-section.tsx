import { Shield, DollarSign, CheckCircle, Truck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const trustPillars = [
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "No hidden costs. Full breakdown before you commit.",
    image: "/transparent-pricing-calculator-financial-documents.jpg",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Receipted & traceable transactions for your peace of mind.",
    image: "/secure-payment-transaction-credit-card-security-pr.jpg",
  },
  {
    icon: CheckCircle,
    title: "Verified Global Dealers",
    description: "We work only with trusted, verified international dealers.",
    image: "/professional-car-dealer-handshake-business-meeting.jpg",
  },
  {
    icon: Truck,
    title: "Hassle-Free Clearance",
    description: "We handle customs, taxes, and delivery to your location.",
    image: "/car-shipping-container-port-logistics-professional.jpg",
  },
]

export function TrustSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Why Choose Wilphil Imports?
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Your trusted partner for seamless car importation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPillars.map((pillar, index) => (
            <Card
              key={index}
              className="border-border/50 shadow-lg hover:shadow-2xl transition-all hover:scale-105 hover:border-secondary/50 group overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pillar.image || "/placeholder.svg"}
                  alt={pillar.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              </div>
              <CardContent className="pt-6 relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors group-hover:scale-110 duration-300 -mt-14 border-4 border-background shadow-lg">
                    <pillar.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed text-pretty">{pillar.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
