import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-secondary to-secondary/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
            Ready to Import Your Car? Get a FREE Consultation Today.
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Don't risk scams or overpriced deals. Let us handle the process for you with full transparency and
            professionalism.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8" asChild>
              <a href="#contact">
                Get a Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white hover:bg-white/90 text-primary border-white text-lg px-8"
              asChild
            >
              <Link href="https://wa.me/254724577131" target="_blank">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us Now
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
