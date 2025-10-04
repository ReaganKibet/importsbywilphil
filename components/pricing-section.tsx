import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Cost Breakdown / Transparency</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No hidden fees — full cost breakdown before you commit
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-secondary/20">
            <CardHeader className="bg-secondary/5">
              <CardTitle className="text-2xl text-center">Example: Toyota Harrier 2018 (Landed Cost)</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-foreground font-medium">Purchase Price (FOB)</span>
                  <span className="text-foreground font-semibold">KES 1,800,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-foreground font-medium">Shipping & Insurance</span>
                  <span className="text-foreground font-semibold">KES 150,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-foreground font-medium">Import Duty (35%)</span>
                  <span className="text-foreground font-semibold">KES 630,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-foreground font-medium">Excise Duty (20%)</span>
                  <span className="text-foreground font-semibold">KES 360,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-foreground font-medium">VAT (16%)</span>
                  <span className="text-foreground font-semibold">KES 288,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-foreground font-medium">IDF, RDL & Other Fees</span>
                  <span className="text-foreground font-semibold">KES 80,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b">
                  <span className="text-foreground font-medium">Clearing & Delivery</span>
                  <span className="text-foreground font-semibold">KES 120,000</span>
                </div>
                <div className="flex justify-between items-center py-4 bg-secondary/10 -mx-6 px-6 rounded-lg mt-4">
                  <span className="text-foreground font-bold text-lg">Total Landed Cost</span>
                  <span className="text-secondary font-bold text-2xl">KES 3,428,000</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Full Transparency:</strong> This is an example breakdown. Your
                    actual costs will vary based on the car model, year, engine size, and current exchange rates. We
                    provide your exact quotation before you commit.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
