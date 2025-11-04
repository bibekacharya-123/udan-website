import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2 } from "lucide-react"

// Sample blog data - in a real app, this would come from a CMS or database
const blogPosts = [
  {
    id: 1,
    title: "Top 10 Skills Employers Look for in 2024",
    excerpt:
      "Discover the most in-demand skills that can boost your career prospects and help you stand out in today's competitive job market.",
    content: `
      <p>The job market is constantly evolving, and staying ahead of the curve requires understanding what employers value most. In 2024, the landscape has shifted significantly, with new technologies and changing work dynamics reshaping what companies look for in candidates.</p>
      
      <h2>1. Digital Literacy and Tech Savviness</h2>
      <p>In our increasingly digital world, basic computer skills are no longer enough. Employers are looking for candidates who can adapt to new technologies quickly and efficiently. This includes understanding cloud-based tools, collaboration platforms, and industry-specific software.</p>
      
      <h2>2. Data Analysis and Interpretation</h2>
      <p>The ability to work with data has become crucial across all industries. Whether it's analyzing customer behavior, tracking performance metrics, or making data-driven decisions, employers value candidates who can turn raw data into actionable insights.</p>
      
      <h2>3. Emotional Intelligence</h2>
      <p>As workplaces become more collaborative and diverse, emotional intelligence has emerged as a critical skill. This includes self-awareness, empathy, and the ability to manage relationships effectively in professional settings.</p>
      
      <h2>4. Adaptability and Flexibility</h2>
      <p>The rapid pace of change in today's business environment means employers need team members who can pivot quickly and embrace new challenges. Demonstrating adaptability shows you can thrive in uncertain situations.</p>
      
      <h2>5. Communication Skills</h2>
      <p>Strong communication remains fundamental, but it's evolved to include digital communication, cross-cultural awareness, and the ability to convey complex ideas simply and clearly across various mediums.</p>
      
      <p>By developing these skills, you'll position yourself as a valuable asset to any organization and increase your chances of career success in 2024 and beyond.</p>
    `,
    author: "Sarah Johnson",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Career Tips",
    image: "/placeholder.svg?height=400&width=800",
    featured: true,
  },
  {
    id: 2,
    title: "How to Write a Compelling Cover Letter",
    excerpt:
      "Learn the art of crafting cover letters that grab attention and showcase your unique value proposition to potential employers.",
    content: `
      <p>A well-written cover letter can be the difference between landing an interview and having your application overlooked. In today's competitive job market, your cover letter needs to do more than just introduce you – it needs to tell a compelling story about why you're the perfect fit for the role.</p>
      
      <h2>Start with a Strong Opening</h2>
      <p>Your opening paragraph should immediately grab the reader's attention. Instead of starting with "I am writing to apply for...", try opening with a specific achievement or a compelling reason why you're interested in the company.</p>
      
      <h2>Show, Don't Just Tell</h2>
      <p>Rather than simply listing your skills, provide specific examples of how you've used them to achieve results. Use metrics and concrete outcomes whenever possible to demonstrate your impact.</p>
      
      <h2>Research the Company</h2>
      <p>Demonstrate that you've done your homework by mentioning specific aspects of the company that appeal to you. This shows genuine interest and helps you stand out from generic applications.</p>
      
      <h2>Address the Job Requirements</h2>
      <p>Carefully read the job description and address the key requirements in your cover letter. Show how your experience aligns with what they're looking for.</p>
      
      <h2>End with a Call to Action</h2>
      <p>Close your cover letter by expressing enthusiasm for the opportunity and suggesting next steps, such as scheduling an interview or providing additional information.</p>
    `,
    author: "Michael Chen",
    date: "2024-01-12",
    readTime: "7 min read",
    category: "Job Search",
    image: "/placeholder.svg?height=400&width=800",
    featured: false,
  },
  {
    id: 3,
    title: "Remote Work: Best Practices for Success",
    excerpt:
      "Master the art of remote work with proven strategies for productivity, communication, and maintaining work-life balance.",
    content: `
      <p>Remote work has become the new normal for many professionals. While it offers flexibility and eliminates commute time, it also presents unique challenges. Here's how to excel in a distributed work environment.</p>
      
      <h2>Create a Dedicated Workspace</h2>
      <p>Having a designated area for work helps create boundaries between your professional and personal life. This doesn't need to be a separate room – even a specific corner of a room can work effectively.</p>
      
      <h2>Establish a Routine</h2>
      <p>Without the structure of a traditional office, it's important to create your own routine. Set regular working hours, take breaks, and maintain consistent start and end times for your workday.</p>
      
      <h2>Communicate Proactively</h2>
      <p>In a remote environment, overcommunication is often better than undercommunication. Keep your team updated on your progress, ask questions when needed, and be responsive to messages.</p>
      
      <h2>Use the Right Tools</h2>
      <p>Invest in reliable technology and familiarize yourself with collaboration tools. This includes video conferencing software, project management platforms, and communication apps.</p>
      
      <h2>Maintain Work-Life Balance</h2>
      <p>When your home is your office, it can be challenging to disconnect. Set clear boundaries, take regular breaks, and make time for activities outside of work.</p>
    `,
    author: "Emily Rodriguez",
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Remote Work",
    image: "/placeholder.svg?height=400&width=800",
    featured: false,
  },
]

// Related posts function
function getRelatedPosts(currentPostId: number, category: string) {
  return blogPosts.filter((post) => post.id !== currentPostId && post.category === category).slice(0, 3)
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const postId = Number.parseInt(params.id)
  const post = blogPosts.find((p) => p.id === postId)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(post.id, post.category)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-96 lg:h-[500px] overflow-hidden">
        <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">{post.category}</Badge>
            <h1 className="text-3xl lg:text-5xl font-serif font-bold text-white mb-4">{post.title}</h1>
            <div className="flex items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Article Actions */}
          <div className="flex items-center justify-between mb-8 pb-8 border-b">
            <Link href="/blog">
              <Button variant="outline" className="group bg-transparent">
                <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Blog
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              <Share2 size={16} className="mr-2" />
              Share
            </Button>
          </div>

          {/* Article Body */}
          <div
            className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Bio */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{post.author}</h3>
                <p className="text-muted-foreground">Career Specialist & Content Writer</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 lg:py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-center mb-12">Related Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48">
                    <Image
                      src={relatedPost.image || "/placeholder.svg"}
                      alt={relatedPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2">
                      {relatedPost.category}
                    </Badge>
                    <CardTitle className="text-lg font-serif line-clamp-2">{relatedPost.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{relatedPost.excerpt}</p>
                    <Link href={`/blog/${relatedPost.id}`}>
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
      )}
    </div>
  )
}
