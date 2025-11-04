import { Shield, Award, Users, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Shield,
    title: "Trusted & Licensed",
    description: "Government approved recruitment agency with all necessary licenses and certifications",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "Over 10 years of successful placements with 98% client satisfaction rate",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Dedicated counselors to guide you through every step of your journey abroad",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance for all your queries and concerns",
  },
]

export function AboutSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">About Udaan Nepal</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Udaan Nepal is Nepal's premier manpower recruitment agency, dedicated to connecting skilled Nepalese
              professionals with international employment opportunities. With over a decade of experience, we have
              successfully placed thousands of candidates in prestigious positions across the globe.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our commitment to excellence, transparency, and ethical practices has made us a trusted partner for both
              job seekers and international employers. We specialize in various sectors including healthcare,
              hospitality, construction, and skilled trades.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Learn More About Us
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-sm border border-border">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-card-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
