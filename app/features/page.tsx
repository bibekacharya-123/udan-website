import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Users,
  Brain,
  BarChart3,
  Shield,
  Zap,
  Globe,
  CheckCircle,
  Clock,
  Target,
  MessageSquare,
  FileText,
  Settings,
  ChevronDown,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function FeaturesPage() {
  const features = [
    {
      icon: Brain,
      title: "Smart Matching",
      description:
        "Advanced algorithms match candidates with perfect job opportunities based on skills, experience, and preferences.",
      benefits: ["95% accuracy rate", "Instant matching", "Smart recommendations"],
    },
    {
      icon: Users,
      title: "Candidate Management",
      description:
        "Comprehensive candidate database with detailed profiles, skill assessments, and application tracking.",
      benefits: ["Centralized database", "Skill verification", "Progress tracking"],
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Real-time analytics and reporting to track recruitment performance and optimize hiring strategies.",
      benefits: ["Performance metrics", "Custom reports", "Data visualization"],
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Enterprise-grade security with full compliance to international data protection regulations.",
      benefits: ["GDPR compliant", "Data encryption", "Secure access"],
    },
    {
      icon: Zap,
      title: "Automated Workflows",
      description: "Streamline recruitment processes with automated screening, scheduling, and communication.",
      benefits: ["Time savings", "Reduced errors", "Consistent process"],
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Connect with international employers and candidates across 25+ countries worldwide.",
      benefits: ["Multi-language support", "Currency conversion", "Local compliance"],
    },
  ]

  const additionalFeatures = [
    {
      icon: CheckCircle,
      title: "Document Verification",
      description: "Automated document verification and validation",
    },
    { icon: Clock, title: "Real-time Updates", description: "Instant notifications and status updates" },
    { icon: Target, title: "Smart Filtering", description: "Advanced search and filtering capabilities" },
    { icon: MessageSquare, title: "Communication Hub", description: "Integrated messaging and video interviews" },
    { icon: FileText, title: "Contract Management", description: "Digital contract creation and management" },
    { icon: Settings, title: "Custom Workflows", description: "Configurable recruitment workflows" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            Platform Features
          </Badge>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Powerful Features for Modern Recruitment</h1>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
            Discover how Udaan Nepal's comprehensive feature set transforms the way you connect talent with
            opportunities across the globe.
          </p>
          <Button variant="secondary" size="lg">
            Start Free Trial
          </Button>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Core Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to streamline your recruitment process and connect the right people with the right
              opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-primary/20 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-serif text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Additional Capabilities</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Extended features that make Udaan Nepal the complete solution for your recruitment needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-background rounded-lg border">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Recruitment?</h2>
          <p className="text-xl text-primary-foreground/80 mb-8">
            Join thousands of companies already using Udaan Nepal to find the perfect talent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="lg">
                  Get Started Free
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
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
            <Button
              variant="outline"
              size="lg"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
