import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, ArrowRight, Mail, Bell, Sparkles } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

// Sample blog data - in a real app, this would come from a CMS or database
const blogPosts = [
  {
    id: 1,
    title: "Top 10 Skills Employers Look for in 2024",
    excerpt:
      "Discover the most in-demand skills that can boost your career prospects and help you stand out in today's competitive job market.",
    content:
      "The job market is constantly evolving, and staying ahead of the curve requires understanding what employers value most...",
    author: "Sarah Johnson",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Career Tips",
    image: "/placeholder.svg?height=300&width=600",
    featured: true,
  },
  {
    id: 2,
    title: "How to Write a Compelling Cover Letter",
    excerpt:
      "Learn the art of crafting cover letters that grab attention and showcase your unique value proposition to potential employers.",
    content:
      "A well-written cover letter can be the difference between landing an interview and having your application overlooked...",
    author: "Michael Chen",
    date: "2024-01-12",
    readTime: "7 min read",
    category: "Job Search",
    image: "/placeholder.svg?height=300&width=600",
    featured: false,
  },
  {
    id: 3,
    title: "Remote Work: Best Practices for Success",
    excerpt:
      "Master the art of remote work with proven strategies for productivity, communication, and maintaining work-life balance.",
    content:
      "Remote work has become the new normal for many professionals. Here's how to excel in a distributed work environment...",
    author: "Emily Rodriguez",
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Remote Work",
    image: "/placeholder.svg?height=300&width=600",
    featured: false,
  },
  {
    id: 4,
    title: "Navigating Career Changes in Your 30s",
    excerpt:
      "Practical advice for professionals looking to pivot their careers and embrace new opportunities later in their professional journey.",
    content:
      "Making a career change in your 30s can feel daunting, but with the right approach, it can lead to greater fulfillment...",
    author: "David Park",
    date: "2024-01-08",
    readTime: "8 min read",
    category: "Career Development",
    image: "/placeholder.svg?height=300&width=600",
    featured: false,
  },
  {
    id: 5,
    title: "Interview Preparation: A Complete Guide",
    excerpt:
      "From research to follow-up, master every aspect of the interview process with our comprehensive preparation guide.",
    content:
      "Interviews can be nerve-wracking, but proper preparation can help you feel confident and perform your best...",
    author: "Lisa Thompson",
    date: "2024-01-05",
    readTime: "10 min read",
    category: "Interview Tips",
    image: "/placeholder.svg?height=300&width=600",
    featured: true,
  },
  {
    id: 6,
    title: "Building Your Professional Network",
    excerpt:
      "Discover effective strategies for expanding your professional network and leveraging connections for career growth.",
    content:
      "Networking isn't just about collecting business cards – it's about building meaningful professional relationships...",
    author: "James Wilson",
    date: "2024-01-03",
    readTime: "6 min read",
    category: "Networking",
    image: "/placeholder.svg?height=300&width=600",
    featured: false,
  },
]

const categories = [
  "All",
  "Career Tips",
  "Job Search",
  "Remote Work",
  "Career Development",
  "Interview Tips",
  "Networking",
]

export default function BlogPage() {
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar component */}
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-serif font-bold mb-6">Career Insights & Tips</h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
              Stay ahead in your career journey with expert advice, industry insights, and practical tips from our team
              of career specialists.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-center mb-12">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-64">
                    <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                    <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">Featured</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <User size={16} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="w-fit mb-2">
                      {post.category}
                    </Badge>
                    <CardTitle className="text-xl lg:text-2xl font-serif">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                    <Link href={`/blog/${post.id}`}>
                      <Button variant="outline" className="group bg-transparent">
                        Read More
                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-8 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-center mb-12">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="w-fit mb-2">
                    {post.category}
                  </Badge>
                  <CardTitle className="text-lg font-serif line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  <Link href={`/blog/${post.id}`}>
                    <Button variant="outline" size="sm" className="group bg-transparent">
                      Read More
                      <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Newsletter Signup section */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-primary/5 via-secondary/10 to-accent/5 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles size={16} />
            <span>Join 10,000+ Career Professionals</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Never Miss Career Opportunities
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Get exclusive career insights, job market trends, and expert tips delivered straight to your inbox. Join
            thousands of professionals advancing their careers with our weekly newsletter.
          </p>

          <div className="bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 max-w-md mx-auto shadow-xl">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="p-3 bg-primary/10 rounded-full">
                <Mail className="text-primary" size={24} />
              </div>
              <div className="p-3 bg-secondary/10 rounded-full">
                <Bell className="text-secondary" size={24} />
              </div>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-6 py-4 rounded-xl border border-input bg-background/50 backdrop-blur-sm text-center text-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
              <Button
                size="lg"
                className="w-full py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Subscribe Now
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              ✨ Free forever. Unsubscribe anytime. No spam, we promise.
            </p>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-8 mt-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Weekly Updates</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Expert Insights</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Career Tips</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer component */}
      <Footer />
    </div>
  )
}
