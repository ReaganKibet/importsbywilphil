import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const carCategories = [
  {
    title: "SUVs",
    examples: "Land Cruiser, Prado, BMW X5",
    image: "/toyota-land-cruiser-suv.png",
  },
  {
    title: "Sedans",
    examples: "Toyota Axio, Honda Fit, Nissan Note",
    image: "/toyota-axio-sedan.jpg",
  },
  {
    title: "EVs & Hybrids",
    examples: "Nissan Leaf, Toyota Aqua, Hyundai Ioniq",
    image: "/nissan-leaf-electric-car.png",
  },
  {
    title: "Luxury Cars",
    examples: "Mercedes-Benz GLE, Lexus RX, BMW 7 Series",
    image: "/mercedes-benz-gle-luxury-suv.jpg",
  },
]

export function CarsSection() {
  return (
    <section id="cars" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Car Categories We Import</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From practical sedans to luxury vehicles — we source them all
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {carCategories.map((category, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  className="w-full h-48 object-cover"
                />
              </CardHeader>
              <CardContent className="pt-6">
                <CardTitle className="text-xl mb-2">{category.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{category.examples}</p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="https://wa.me/254724577131" target="_blank">
                    Get a Quote
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
