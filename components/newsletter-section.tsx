import { Button } from "@/components/ui/button"
import { ArrowRight, Mail, Bell, Sparkles, TrendingUp, Users, Award } from "lucide-react"

export function NewsletterSection() {
  return (
    <section className="py-20 lg:py-24 bg-gradient-to-br from-primary/5 via-secondary/10 to-accent/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              <span>Join 10,000+ Career Professionals</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Accelerate Your Career Journey
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Get exclusive career insights, job opportunities, and expert guidance delivered to your inbox. Join
              thousands of professionals who trust Udaan Nepal for their career growth.
            </p>

            {/* Benefits */}
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <TrendingUp className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Market Insights</h4>
                  <p className="text-xs text-muted-foreground">Latest trends</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Users className="text-secondary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Job Opportunities</h4>
                  <p className="text-xs text-muted-foreground">Exclusive listings</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Award className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Expert Tips</h4>
                  <p className="text-xs text-muted-foreground">Career guidance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="p-3 bg-primary/10 rounded-full">
                <Mail className="text-primary" size={24} />
              </div>
              <div className="p-3 bg-secondary/10 rounded-full">
                <Bell className="text-secondary" size={24} />
              </div>
            </div>

            <h3 className="text-2xl font-serif font-bold text-center mb-2">Stay Ahead</h3>
            <p className="text-muted-foreground text-center mb-6">
              Subscribe for weekly career insights and opportunities
            </p>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-6 py-4 rounded-xl border border-input bg-background/50 backdrop-blur-sm text-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
              <Button
                size="lg"
                className="w-full py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Subscribe Now
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </div>

            <p className="text-sm text-muted-foreground text-center mt-4">
              ✨ Free forever. Unsubscribe anytime. No spam, we promise.
            </p>

            {/* Trust indicators */}
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Weekly</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Expert Content</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>10k+ Subscribers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
