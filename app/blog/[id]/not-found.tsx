import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, FileX } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="mb-8">
          <FileX size={64} className="mx-auto text-muted-foreground mb-4" />
          <h1 className="text-4xl font-serif font-bold mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-8">
            Sorry, we couldn't find the blog post you're looking for. It may have been moved or deleted.
          </p>
        </div>
        <div className="space-y-4">
          <Link href="/blog">
            <Button className="w-full">
              <ArrowLeft size={16} className="mr-2" />
              Back to Blog
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full bg-transparent">
              Go to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
