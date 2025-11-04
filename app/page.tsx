import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TopJobsSection } from "@/components/top-jobs-section"
import { FeaturesSection } from "@/components/features-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { BlogSection } from "@/components/blog-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"
import { NewsletterSection } from "@/components/newsletter-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TopJobsSection />
      <FeaturesSection />
      <WhyChooseUsSection />
      <BlogSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
