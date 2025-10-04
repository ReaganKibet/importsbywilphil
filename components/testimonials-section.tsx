"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Brian K.",
    location: "Nairobi",
    car: "Toyota Prado 2019",
    quote:
      "Wilphil made my dream car a reality! Imported my Toyota Prado in 7 weeks. Smooth & stress-free process. They kept me updated every step of the way.",
    rating: 5,
  },
  {
    name: "Mercy A.",
    location: "Mombasa",
    car: "Nissan X-Trail 2020",
    quote:
      "I was worried about hidden charges, but they gave me the exact breakdown upfront. No surprises! Professional service from start to finish.",
    rating: 5,
  },
  {
    name: "David M.",
    location: "Kisumu",
    car: "Mercedes-Benz GLE 2018",
    quote:
      "Fast, honest, and very professional. They handled all the paperwork and customs clearance. I just picked up my car at the port. Highly recommend!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Client Success Stories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from our satisfied customers who drove their dreams home
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 hover:border-secondary transition-colors">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  <p className="text-sm text-secondary font-medium mt-1">{testimonial.car}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
