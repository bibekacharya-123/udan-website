"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Building2,
  DollarSign,
  Clock,
  Users,
  Calendar,
  AlertCircle,
  FileText,
  Home,
  Utensils,
  Phone,
  Mail,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AuthModal } from "@/components/auth-modal"

// This would typically come from a database or API
const jobs = [
  {
    id: 1,
    title: "Construction Worker",
    company: "Dubai Construction Co.",
    location: "Dubai",
    country: "UAE",
    agency: "Global Manpower",
    salary: "$2,500/month",
    salaryNPR: "NPR 3,35,000/month",
    type: "Full-time",
    posted: "2 hours ago",
    logo: "/construction-company-logo.png",
    photo: "/construction-site-dubai-skyline.jpg",
    description:
      "Join our team building the future of Dubai. We are looking for experienced construction workers to work on high-rise building projects. The role involves concrete work, steel fixing, and general construction activities. Safety training will be provided.",
    genderRequirement: "Male Only",
    isUrgent: true,
    overtimePolicy: "1.5x rate after 8 hours, 2x rate on weekends",
    workingHours: "8 hours/day, 6 days/week",
    annualLeave: "30 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-15", "2024-01-20", "2024-01-25"],
    lotNumber: "LOT-2024-UAE-001",
    requirements: [
      "Minimum 2 years construction experience",
      "Physical fitness required",
      "Basic English communication",
      "Valid passport with 6+ months validity",
      "Medical fitness certificate",
    ],
    benefits: [
      "Free accommodation in company housing",
      "Three meals per day provided",
      "Medical insurance coverage",
      "Annual flight ticket to Nepal",
      "Overtime opportunities available",
    ],
    agencyContact: {
      phone: "+977-1-4567890",
      email: "jobs@globalmanpower.com",
      address: "Putalisadak, Kathmandu, Nepal",
    },
  },
  // Add other jobs here...
]

interface JobDetailsPageProps {
  params: {
    id: string
  }
}

export default function JobDetailsPage({ params }: JobDetailsPageProps) {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const job = jobs.find((j) => j.id === Number.parseInt(params.id))

  if (!job) {
    notFound()
  }

  const handleApplyClick = () => {
    setIsAuthModalOpen(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Link>
        </div>

        {/* Job Header */}
        <div className="bg-card rounded-lg border p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <img
              src={job.photo || "/placeholder.svg"}
              alt={`${job.title} in ${job.location}`}
              className="w-full lg:w-96 h-48 lg:h-64 object-cover rounded-lg"
            />

            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={job.logo || "/placeholder.svg"}
                    alt={`${job.company} logo`}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">{job.title}</h1>
                    <p className="text-lg text-muted-foreground">{job.company}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {job.isUrgent && (
                    <Badge variant="destructive">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Urgent Hiring
                    </Badge>
                  )}
                  <Badge variant="secondary">{job.type}</Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="font-medium">
                    {job.location}, {job.country}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  <span>Agency: {job.agency}</span>
                </div>

                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-600">{job.salary}</span>
                  <span className="text-muted-foreground">({job.salaryNPR})</span>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>{job.genderRequirement}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Posted {job.posted}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <span>Lot: {job.lotNumber}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {job.foodAccommodation.food && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Utensils className="w-3 h-3" />
                    Food Provided
                  </Badge>
                )}
                {job.foodAccommodation.accommodation && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Home className="w-3 h-3" />
                    Accommodation
                  </Badge>
                )}
              </div>

              <Button size="lg" className="w-full md:w-auto" onClick={handleApplyClick}>
                Apply Now
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{job.description}</p>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle>Benefits & Facilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Job Details */}
            <Card>
              <CardHeader>
                <CardTitle>Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-1">Working Hours</h4>
                  <p className="text-sm text-muted-foreground">{job.workingHours}</p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-1">Contract Period</h4>
                  <p className="text-sm text-muted-foreground">{job.contactPeriod}</p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-1">Annual Leave</h4>
                  <p className="text-sm text-muted-foreground">{job.annualLeave}</p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-1">Overtime Policy</h4>
                  <p className="text-sm text-muted-foreground">{job.overtimePolicy}</p>
                </div>
              </CardContent>
            </Card>

            {/* Interview Dates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Interview Dates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {job.interviewDates.map((date, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm">
                        {new Date(date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Agency Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Agency Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <a href={`tel:${job.agencyContact.phone}`} className="text-sm hover:text-primary">
                    {job.agencyContact.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <a href={`mailto:${job.agencyContact.email}`} className="text-sm hover:text-primary">
                    {job.agencyContact.email}
                  </a>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-0.5" />
                  <span className="text-sm text-muted-foreground">{job.agencyContact.address}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} jobTitle={job.title} />
    </main>
  )
}
