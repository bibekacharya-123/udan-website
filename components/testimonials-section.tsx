import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Talent",
    company: "TechCorp Global",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "Udaan Nepal transformed our hiring process completely. We reduced our time-to-hire by 65% and the quality of candidates has improved dramatically.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "HR Director",
    company: "InnovateLabs",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "The smart matching feature is incredible. It saves us hours of manual screening and consistently finds candidates that are perfect fits for our roles.",
    rating: 5,
  },
  {
    name: "Emily Johnson",
    role: "Recruitment Manager",
    company: "Global Solutions Inc",
    image: "/placeholder.svg?height=80&width=80",
    content:
      "Managing international hiring used to be a nightmare. Now with Udaan Nepal, we can hire across 15 countries seamlessly with full compliance.",
    rating: 5,
  },
]

const companies = [
  { name: "TechCorp", logo: "/placeholder.svg?height=40&width=120" },
  { name: "InnovateLabs", logo: "/placeholder.svg?height=40&width=120" },
  { name: "Global Solutions", logo: "/placeholder.svg?height=40&width=120" },
  { name: "FutureTech", logo: "/placeholder.svg?height=40&width=120" },
  { name: "DataDriven", logo: "/placeholder.svg?height=40&width=120" },
  { name: "CloudFirst", logo: "/placeholder.svg?height=40&width=120" },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Testimonials
          </Badge>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Loved by HR Teams Worldwide</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers have to say about their experience with Udaan Nepal
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-primary/20 mb-4" />

                <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Company Logos */}
        <div className="text-center">
          <p className="text-muted-foreground mb-8">Trusted by leading companies worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {companies.map((company, index) => (
              <img
                key={index}
                src={company.logo || "/placeholder.svg"}
                alt={company.name}
                className="h-8 grayscale hover:grayscale-0 transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
