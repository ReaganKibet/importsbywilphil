import { Card, CardContent } from "@/components/ui/card"
import { Search, FileText, CreditCard, Ship, FileCheck, Home } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Share Your Ideal Car",
    description: "Tell us the make, model, year, and specifications you want.",
    image: "/person-browsing-cars-online-laptop-car-selection-p.jpg",
  },
  {
    icon: FileText,
    number: "02",
    title: "Get Your Invoice",
    description: "Receive a detailed quotation with full cost breakdown.",
    image: "/invoice-document-pricing-breakdown-professional-bu.jpg",
  },
  {
    icon: CreditCard,
    number: "03",
    title: "Secure Your Order",
    description: "Make payment and confirm your order with us.",
    image: "/secure-payment-credit-card-transaction-professiona.jpg",
  },
  {
    icon: Ship,
    number: "04",
    title: "Car is Shipped",
    description: "Safe, reliable shipping from source to Kenya.",
    image: "/car-shipping-cargo-ship-ocean-transport-profession.jpg",
  },
  {
    icon: FileCheck,
    number: "05",
    title: "Cleared at Port",
    description: "We handle all customs, taxes, and documentation.",
    image: "/customs-clearance-port-documentation-professional.jpg",
  },
  {
    icon: Home,
    number: "06",
    title: "Delivered to You",
    description: "Pick up at port or have it delivered to your location.",
    image: "/car-delivery-happy-customer-receiving-keys-profess.jpg",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Car Importation Process</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Six simple steps from selection to delivery</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="relative border-2 hover:border-secondary transition-all hover:shadow-xl group overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={step.image || "/placeholder.svg"}
                  alt={step.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>
              <CardContent className="pt-6">
                <div className="absolute -top-4 left-6 bg-secondary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg border-4 border-background z-10">
                  {step.number}
                </div>
                <div className="mt-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                    <step.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
