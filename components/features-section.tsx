import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Users, BarChart3, Shield, Zap, Globe, CheckCircle, Clock } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Smart Matching",
    description:
      "Advanced algorithms match candidates to positions with 95% accuracy, saving you time and improving hire quality.",
    badge: "Most Popular",
  },
  {
    icon: Users,
    title: "Collaborative Hiring",
    description:
      "Enable your entire team to participate in the hiring process with role-based permissions and real-time collaboration.",
    badge: null,
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Get deep insights into your hiring funnel, candidate sources, and team performance with comprehensive reporting.",
    badge: null,
  },
  {
    icon: Shield,
    title: "Compliance Management",
    description: "Stay compliant with international hiring laws and regulations across 25+ countries automatically.",
    badge: "Enterprise",
  },
  {
    icon: Zap,
    title: "Automated Workflows",
    description: "Streamline repetitive tasks with customizable automation for screening, scheduling, and follow-ups.",
    badge: null,
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Manage international hiring with multi-language support, currency conversion, and local compliance.",
    badge: null,
  },
]

const benefits = [
  "Reduce time-to-hire by 60%",
  "Improve candidate quality by 40%",
  "Save 15+ hours per week",
  "Increase team productivity",
  "Better candidate experience",
  "Comprehensive audit trails",
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Everything You Need to Hire Better</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive platform provides all the tools you need to streamline your recruitment process and make
            better hiring decisions.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      {feature.badge && (
                        <Badge variant={feature.badge === "Enterprise" ? "default" : "secondary"} className="text-xs">
                          {feature.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-card rounded-2xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-6">Measurable Results from Day One</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our customers see immediate improvements in their hiring process. Join thousands of HR teams who have
                transformed their recruitment with Udaan Nepal.
              </p>
              <div className="grid gap-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=500"
                alt="Analytics Dashboard"
                className="w-full rounded-xl shadow-lg"
              />
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <div>
                    <div className="text-sm font-semibold">Time Saved</div>
                    <div className="text-2xl font-bold">15+ hrs/week</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
