export function CountriesSection() {
  const countries = [
    {
      flag: "🇯🇵",
      name: "Japan",
      badge: "Our #1 Source",
      description:
        "Japan leads in affordability, reliability, and choice. From Toyota and Nissan to Subaru and Mazda, Japanese cars are well-maintained, fuel-efficient, and perfectly suited for Kenyan roads.",
      image: "/tokyo-japan-cityscape-modern-cars-street-realistic.jpg",
    },
    {
      flag: "🇬🇧",
      name: "United Kingdom",
      badge: null,
      description:
        "Looking for European models or luxury brands? The UK is an excellent source of right-hand-drive cars, including Mercedes, BMW, Land Rover, and Audi.",
      image: "/london-uk-luxury-cars-street-scene-realistic.jpg",
    },
    {
      flag: "🇸🇬",
      name: "Singapore",
      badge: null,
      description:
        "Singaporean cars are typically low-mileage and come with strict maintenance records, making them a reliable option for buyers seeking high standards.",
      image: "/singapore-modern-city-premium-cars-realistic.jpg",
    },
    {
      flag: "🇿🇦",
      name: "South Africa",
      badge: null,
      description:
        "Proximity means quicker shipping times and access to vehicles already configured for right-hand driving.",
      image: "/south-africa-scenic-road-cars-realistic.jpg",
    },
    {
      flag: "🇦🇪",
      name: "Dubai (UAE)",
      badge: null,
      description:
        "Best for luxury SUVs and high-end models at competitive prices. Dubai offers a wide selection of premium brands with attractive deals.",
      image: "/dubai-uae-luxury-cars-skyline-realistic.jpg",
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Where We Import From
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-8" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              At Wilphil Imports, we source cars only from trusted international markets that guarantee quality,
              transparency, and value for money.
            </p>
          </div>

          {/* Countries Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {countries.map((country, index) => (
              <div
                key={index}
                className="bg-card rounded-xl overflow-hidden shadow-lg border border-border/50 hover:shadow-2xl transition-all hover:scale-105 hover:border-secondary/50 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={country.image || "/placeholder.svg"}
                    alt={`${country.name} cars`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className="text-5xl drop-shadow-lg">{country.flag}</span>
                    <div>
                      <h3 className="text-xl font-bold text-white drop-shadow-lg">{country.name}</h3>
                      {country.badge && (
                        <span className="inline-block bg-secondary text-white text-xs font-semibold px-2 py-1 rounded-full mt-1">
                          {country.badge}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground leading-relaxed text-pretty">{country.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Why This Matters */}
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-10 border border-secondary/20">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-center">Why This Matters</h3>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-center text-balance">
              By importing directly from these countries, we give you access to wider choice, better prices, and
              verified quality—advantages you won't always find when buying from local dealers.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
