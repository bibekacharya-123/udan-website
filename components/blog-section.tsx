import { Calendar, User, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BlogSection() {
  const blogPosts = [
    {
      title: "The Future of Digital Recruitment: Trends for 2025",
      excerpt:
        "Discover how digital technology is reshaping the hiring landscape and what it means for your recruitment strategy.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Digital Technology",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "Building Diverse Teams: Best Practices for Inclusive Hiring",
      excerpt:
        "Learn proven strategies to eliminate bias and create more diverse, inclusive workplaces through better hiring practices.",
      author: "Michael Chen",
      date: "March 12, 2024",
      readTime: "7 min read",
      category: "Diversity & Inclusion",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "Remote Hiring Success: Complete Guide for 2024",
      excerpt:
        "Master the art of remote recruitment with our comprehensive guide covering tools, techniques, and best practices.",
      author: "Emily Rodriguez",
      date: "March 10, 2024",
      readTime: "6 min read",
      category: "Remote Work",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "Data-Driven Recruitment: Metrics That Matter",
      excerpt:
        "Transform your hiring process with key metrics and analytics that drive better recruitment decisions and outcomes.",
      author: "David Park",
      date: "March 8, 2024",
      readTime: "4 min read",
      category: "Analytics",
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Latest Insights & Resources</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay ahead of the curve with expert insights, industry trends, and practical guides to optimize your
            recruitment strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 hover:border-primary/20 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-3 font-sans group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <span className="font-medium">{post.readTime}</span>
                </div>

                <Button variant="ghost" className="group/btn p-0 h-auto font-medium text-primary hover:text-primary/80">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            View All Articles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
