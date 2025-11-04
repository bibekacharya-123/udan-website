"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play, ArrowRight } from "lucide-react"

const heroSlides = [
  {
    image: "/images/hero-carousel.png",
    title: "Transform Your Hiring Process",
    subtitle: "Advanced recruitment platform that helps you find, screen, and hire the best talent 60% faster",
    cta: "Start Free Trial",
  },
  {
    image: "/placeholder.svg?height=600&width=1200",
    title: "Collaborate Seamlessly",
    subtitle: "Enable your entire team to participate in hiring with real-time collaboration tools and workflows",
    cta: "Watch Demo",
  },
  {
    image: "/placeholder.svg?height=600&width=1200",
    title: "Scale Globally with Confidence",
    subtitle: "Manage international hiring across 25+ countries with automated compliance and local expertise",
    cta: "Explore Features",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="relative h-[80vh] sm:h-screen overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white max-w-4xl px-4 sm:px-6 lg:px-8">
              <h1 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 w-full sm:w-auto min-h-[48px]"
                >
                  {slide.cta === "Watch Demo" ? (
                    <Play className="mr-2 h-5 w-5" />
                  ) : (
                    <ArrowRight className="mr-2 h-5 w-5" />
                  )}
                  {slide.cta}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary px-6 sm:px-8 bg-transparent w-full sm:w-auto min-h-[48px]"
                >
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full transition-colors min-w-[44px] min-h-[44px] items-center justify-center hidden md:block"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full transition-colors min-w-[44px] min-h-[44px] hidden md:block items-center justify-center"
        aria-label="Next slide"
      >
        <ChevronRight size={20} className="sm:w-6 sm:h-6" />
      </button>
    </section>
  )
}
