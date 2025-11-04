import { CheckCircle, Shield, Zap, Users, Globe, Award, ChevronDown } from "lucide-react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Shield,
      title: "Trusted & Secure",
      description: "Bank-level security with encrypted data protection and compliance with international standards.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Reduce hiring time by 75% with our smart matching and automated screening processes.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Dedicated customer success team with 24/7 support and personalized onboarding assistance.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Connect with talent from 50+ countries and expand your hiring beyond geographical boundaries.",
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "95% client satisfaction rate with measurable improvements in hiring quality and speed.",
    },
    {
      icon: CheckCircle,
      title: "Free Forever",
      description: "Core platform features are completely free with optional premium services available on-demand.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Why Choose Udaan Nepal?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of companies who trust us to transform their hiring process with cutting-edge technology and
            unmatched support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl border border-border hover:shadow-lg transition-all duration-300 hover:border-primary/20"
            >
              <div className="flex items-center mb-4">
                <div className="bg-primary/10 p-3 rounded-lg mr-4">
                  <reason.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground font-sans">{reason.title}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-primary/5 p-8 rounded-2xl border border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4 font-sans">Ready to Transform Your Hiring?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join the revolution in recruitment technology. Start hiring smarter, faster, and more effectively today.
            </p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors inline-flex items-center">
                  Get Started Free
                  <ChevronDown className="ml-2 h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                <DropdownMenuItem>
                  <Link href="#" className="w-full">
                    Register as Applicant
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#" className="w-full">
                    Register as Agency
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </section>
  )
}
