"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { User, UserPlus } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  jobTitle?: string
}

export function AuthModal({ isOpen, onClose, jobTitle }: AuthModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-semibold">Login Required</DialogTitle>
        </DialogHeader>

        <div className="py-6">
          <p className="text-center text-muted-foreground mb-6">
            {jobTitle
              ? `To apply for "${jobTitle}", you need to login or create an account.`
              : "You need to login or create an account to apply for jobs."}
          </p>

          <div className="space-y-3">
            <Button
              className="w-full h-12 text-base"
              onClick={() => {
                // Handle login as applicant
                console.log("Login as applicant clicked")
                onClose()
              }}
            >
              <User className="w-5 h-5 mr-2" />
              Login as Applicant
            </Button>

            <Button
              variant="outline"
              className="w-full h-12 text-base bg-transparent"
              onClick={() => {
                // Handle register as applicant
                console.log("Register as applicant clicked")
                onClose()
              }}
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Register as Applicant
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
