"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const carImages = [
    {
      src: "/luxury-toyota-land-cruiser-driving-on-scenic-highw.jpg",
      alt: "Luxury Toyota Land Cruiser on highway",
    },
    {
      src: "/mercedes-benz-luxury-sedan-driving-on-city-street-.jpg",
      alt: "Mercedes-Benz on city street",
    },
    {
      src: "/premium-bmw-sports-car-on-mountain-road-realistic-.jpg",
      alt: "Premium BMW on mountain road",
    },
    {
      src: "/nissan-gtr-performance-car-on-coastal-highway-real.jpg",
      alt: "Nissan GT-R on coastal highway",
    },
    {
      src: "/audi-luxury-sedan-driving-urban-street-realistic.jpg",
      alt: "Audi luxury sedan on urban street",
    },
    {
      src: "/range-rover-suv-off-road-adventure-realistic.jpg",
      alt: "Range Rover SUV on off-road terrain",
    },
    {
      src: "/lexus-premium-sedan-highway-sunset-realistic.jpg",
      alt: "Lexus premium sedan at sunset",
    },
    {
      src: "/porsche-sports-car-winding-road-realistic.jpg",
      alt: "Porsche sports car on winding road",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [carImages.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carImages.length) % carImages.length)
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {carImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent md:from-black/70 md:via-black/40" />
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 md:p-4 rounded-full transition-all hover:scale-110 z-20 border border-white/20"
        aria-label="Previous car"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 md:p-4 rounded-full transition-all hover:scale-110 z-20 border border-white/20"
        aria-label="Next car"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {carImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all ${
              index === currentSlide ? "bg-white w-12" : "bg-white/40 hover:bg-white/60 w-8"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight animate-fade-in drop-shadow-2xl">
            Skip the Middlemen. Import Your Dream Car Today.
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white/95 mb-8 text-pretty leading-relaxed animate-fade-in-delay drop-shadow-lg">
            Why pay inflated local prices? Get the exact car you want—direct from Japan, fully inspected, and delivered
            to Kenya at a fraction of showroom costs.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-delay-2">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-white px-8 py-6 text-lg shadow-2xl hover:shadow-secondary/50 transition-all hover:scale-105 group"
              asChild
            >
              <a href="#contact" className="inline-flex items-center">
                Start Your Import
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/40 hover:border-white/60 px-8 py-6 text-lg backdrop-blur-md shadow-xl transition-all hover:scale-105 group"
              asChild
            >
              <Link href="https://wa.me/254724577131" target="_blank" className="inline-flex items-center">
                <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                WhatsApp Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
