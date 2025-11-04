import { Users, Building2, TrendingUp, Globe } from "lucide-react"

const stats = [
  {
    icon: Users,
    number: "50,000+",
    label: "Active Users",
    description: "HR professionals worldwide",
  },
  {
    icon: Building2,
    number: "2,000+",
    label: "Companies",
    description: "Trust our platform",
  },
  {
    icon: TrendingUp,
    number: "60%",
    label: "Faster Hiring",
    description: "Average time reduction",
  },
  {
    icon: Globe,
    number: "25+",
    label: "Countries",
    description: "Global compliance coverage",
  },
]

export function StatsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-3 sm:mb-4">
            Trusted by Leading Companies
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Join thousands of HR teams who have transformed their recruitment process with Udaan Nepal
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4 sm:p-6">
              <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 lg:mb-6">
                <stat.icon className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-primary" />
              </div>
              <div className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-primary mb-1 sm:mb-2">
                {stat.number}
              </div>
              <div className="font-semibold text-base sm:text-lg lg:text-xl text-foreground mb-1">{stat.label}</div>
              <div className="text-muted-foreground text-xs sm:text-sm lg:text-base leading-relaxed">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
