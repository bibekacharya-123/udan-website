import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { FileX, ArrowLeft } from "lucide-react"

export default function JobNotFound() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="mb-8">
          <FileX className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">Job Not Found</h1>
          <p className="text-muted-foreground text-lg">
            The job you're looking for doesn't exist or may have been removed.
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/">
            <Button size="lg" className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Link href="/jobs">
            <Button size="lg" variant="outline">
              Browse All Jobs
            </Button>
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  )
}
