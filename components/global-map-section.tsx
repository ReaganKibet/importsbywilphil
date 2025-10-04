import { Globe } from "lucide-react"

const countries = [
  { name: "Japan", flag: "🇯🇵" },
  { name: "United Kingdom", flag: "🇬🇧" },
  { name: "Dubai (UAE)", flag: "🇦🇪" },
  { name: "Thailand", flag: "🇹🇭" },
]

export function GlobalMapSection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center">
              <Globe className="h-10 w-10 text-secondary" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Global Sourcing, Local Delivery</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">Your dream car is just one shipment away</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {countries.map((country, index) => (
            <div key={index} className="text-center">
              <div className="text-6xl mb-3">{country.flag}</div>
              <p className="text-lg font-medium">{country.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            We partner with verified dealers across the globe to bring you the best selection of vehicles at competitive
            prices.
          </p>
        </div>
      </div>
    </section>
  )
}
