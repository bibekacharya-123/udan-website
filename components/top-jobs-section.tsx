"use client"
import { MapPin, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Link from "next/link"
// import { AuthModal } from "./auth-modal"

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
    photo: "/construction-site-dubai.jpg",
    description:
      "Join our team building the future of Dubai. We are looking for experienced construction workers to work on high-rise building projects.",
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
  },
  {
    id: 2,
    title: "Hotel Staff",
    company: "Luxury Resort Qatar",
    location: "Doha",
    country: "Qatar",
    agency: "Hospitality Plus",
    salary: "$1,800/month",
    salaryNPR: "NPR 2,41,000/month",
    type: "Full-time",
    posted: "5 hours ago",
    logo: "/luxury-hotel-logo.png",
    photo: "/luxury-hotel-qatar.jpg",
    description:
      "Join our prestigious hotel team in Doha. We are seeking dedicated hospitality professionals for various positions.",
    genderRequirement: "Both Male & Female",
    isUrgent: false,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 6 days/week",
    annualLeave: "21 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-18", "2024-01-22"],
    lotNumber: "LOT-2024-QAT-002",
  },
  {
    id: 3,
    title: "Factory Worker",
    company: "Manufacturing Corp",
    location: "Kuala Lumpur",
    country: "Malaysia",
    agency: "Asia Workforce",
    salary: "$1,200/month",
    salaryNPR: "NPR 1,61,000/month",
    type: "Full-time",
    posted: "1 day ago",
    logo: "/manufacturing-company-logo.png",
    photo: "/modern-factory-malaysia.jpg",
    description:
      "Work in a modern manufacturing facility producing electronics. Training provided for all safety procedures.",
    genderRequirement: "Both Male & Female",
    isUrgent: true,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 5 days/week",
    annualLeave: "14 days paid annual leave",
    foodAccommodation: {
      food: false,
      accommodation: true,
    },
    contactPeriod: "3 years renewable",
    interviewDates: ["2024-01-20", "2024-01-25", "2024-01-30"],
    lotNumber: "LOT-2024-MYS-003",
  },
  {
    id: 4,
    title: "Security Guard",
    company: "Elite Security Services",
    location: "Kuwait City",
    country: "Kuwait",
    agency: "Gulf Security",
    salary: "$1,600/month",
    salaryNPR: "NPR 2,14,000/month",
    type: "Full-time",
    posted: "3 days ago",
    logo: "/security-company-logo.png",
    photo: "/security-guard-kuwait.jpg",
    description:
      "Provide security services for commercial buildings and residential complexes. Previous security experience preferred.",
    genderRequirement: "Male Only",
    isUrgent: false,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "12 hours/day, 6 days/week",
    annualLeave: "30 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-16", "2024-01-21"],
    lotNumber: "LOT-2024-KWT-004",
  },
  {
    id: 5,
    title: "Nurse",
    company: "Al Rahba Hospital",
    location: "Abu Dhabi",
    country: "UAE",
    agency: "Healthcare Staffing",
    salary: "$3,200/month",
    salaryNPR: "NPR 4,29,000/month",
    type: "Full-time",
    posted: "4 hours ago",
    logo: "/hospital-logo.png",
    photo: "/hospital-abu-dhabi.jpg",
    description: "Join our medical team providing quality healthcare services. BSc Nursing degree required.",
    genderRequirement: "Both Male & Female",
    isUrgent: true,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 6 days/week",
    annualLeave: "30 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-17", "2024-01-22"],
    lotNumber: "LOT-2024-UAE-005",
  },
  {
    id: 6,
    title: "Driver",
    company: "Transport Solutions",
    location: "Riyadh",
    country: "Saudi Arabia",
    agency: "Gulf Transport",
    salary: "$1,400/month",
    salaryNPR: "NPR 1,88,000/month",
    type: "Full-time",
    posted: "6 hours ago",
    logo: "/transport-logo.png",
    photo: "/riyadh-transport.jpg",
    description: "Professional drivers needed for company vehicles. Valid driving license required.",
    genderRequirement: "Male Only",
    isUrgent: false,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "10 hours/day, 6 days/week",
    annualLeave: "21 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-19", "2024-01-24"],
    lotNumber: "LOT-2024-SAU-006",
  },
  {
    id: 7,
    title: "Cleaner",
    company: "Facility Management Co.",
    location: "Muscat",
    country: "Oman",
    agency: "Clean Services",
    salary: "$800/month",
    salaryNPR: "NPR 1,07,000/month",
    type: "Full-time",
    posted: "8 hours ago",
    logo: "/cleaning-logo.png",
    photo: "/muscat-facility.jpg",
    description: "Maintain cleanliness in commercial buildings and offices. Training provided.",
    genderRequirement: "Both Male & Female",
    isUrgent: false,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 6 days/week",
    annualLeave: "15 days paid annual leave",
    foodAccommodation: {
      food: false,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-21", "2024-01-26"],
    lotNumber: "LOT-2024-OMN-007",
  },
  {
    id: 8,
    title: "Electrician",
    company: "Power Systems Ltd",
    location: "Manama",
    country: "Bahrain",
    agency: "Technical Staffing",
    salary: "$2,200/month",
    salaryNPR: "NPR 2,95,000/month",
    type: "Full-time",
    posted: "12 hours ago",
    logo: "/electrical-logo.png",
    photo: "/bahrain-electrical.jpg",
    description: "Skilled electricians for industrial and commercial projects. ITI certificate preferred.",
    genderRequirement: "Male Only",
    isUrgent: true,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 6 days/week",
    annualLeave: "28 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "3 years renewable",
    interviewDates: ["2024-01-18", "2024-01-23"],
    lotNumber: "LOT-2024-BHR-008",
  },
  {
    id: 9,
    title: "Chef",
    company: "Fine Dining Restaurant",
    location: "Dubai",
    country: "UAE",
    agency: "Culinary Experts",
    salary: "$2,800/month",
    salaryNPR: "NPR 3,75,000/month",
    type: "Full-time",
    posted: "1 day ago",
    logo: "/restaurant-logo.png",
    photo: "/dubai-restaurant.jpg",
    description: "Experienced chefs for high-end restaurant. Culinary degree and 3+ years experience required.",
    genderRequirement: "Both Male & Female",
    isUrgent: false,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "10 hours/day, 6 days/week",
    annualLeave: "25 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-20", "2024-01-25"],
    lotNumber: "LOT-2024-UAE-009",
  },
  {
    id: 10,
    title: "Warehouse Worker",
    company: "Logistics Hub",
    location: "Jeddah",
    country: "Saudi Arabia",
    agency: "Supply Chain Solutions",
    salary: "$1,300/month",
    salaryNPR: "NPR 1,74,000/month",
    type: "Full-time",
    posted: "2 days ago",
    logo: "/warehouse-logo.png",
    photo: "/jeddah-warehouse.jpg",
    description: "Handle inventory and shipping operations in modern warehouse facility.",
    genderRequirement: "Male Only",
    isUrgent: true,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 6 days/week",
    annualLeave: "20 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-22", "2024-01-27"],
    lotNumber: "LOT-2024-SAU-010",
  },
  {
    id: 11,
    title: "Plumber",
    company: "Building Maintenance Co.",
    location: "Doha",
    country: "Qatar",
    agency: "Technical Services",
    salary: "$1,900/month",
    salaryNPR: "NPR 2,55,000/month",
    type: "Full-time",
    posted: "3 days ago",
    logo: "/plumbing-logo.png",
    photo: "/doha-plumbing.jpg",
    description:
      "Skilled plumbers for residential and commercial projects. Experience with modern plumbing systems required.",
    genderRequirement: "Male Only",
    isUrgent: false,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 6 days/week",
    annualLeave: "25 days paid annual leave",
    foodAccommodation: {
      food: true,
      accommodation: true,
    },
    contactPeriod: "2 years renewable",
    interviewDates: ["2024-01-19", "2024-01-24"],
    lotNumber: "LOT-2024-QAT-011",
  },
  {
    id: 12,
    title: "Accountant",
    company: "Financial Services Ltd",
    location: "Kuwait City",
    country: "Kuwait",
    agency: "Professional Staffing",
    salary: "$2,600/month",
    salaryNPR: "NPR 3,49,000/month",
    type: "Full-time",
    posted: "4 days ago",
    logo: "/accounting-logo.png",
    photo: "/kuwait-office.jpg",
    description: "Qualified accountants for financial reporting and analysis. CA or ACCA qualification preferred.",
    genderRequirement: "Both Male & Female",
    isUrgent: false,
    overtimePolicy: "1.5x rate after 8 hours",
    workingHours: "8 hours/day, 5 days/week",
    annualLeave: "30 days paid annual leave",
    foodAccommodation: {
      food: false,
      accommodation: true,
    },
    contactPeriod: "3 years renewable",
    interviewDates: ["2024-01-21", "2024-01-26"],
    lotNumber: "LOT-2024-KWT-012",
  },
]

export function TopJobsSection() {
  // const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  // const [selectedJob, setSelectedJob] = useState<string>("")

  // const handleJobClick = (jobTitle: string) => {
  //   setSelectedJob(jobTitle)
  //   setIsAuthModalOpen(true)
  // }

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mb-3 sm:mb-4">
            Top Job Opportunities
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Discover the latest job openings from verified agencies across the globe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`}>
              <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20 relative cursor-pointer h-full">
                {job.isUrgent && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge variant="destructive" className="text-xs">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Urgent
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={job.logo || "/placeholder.svg"}
                      alt={`${job.company} logo`}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {job.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-1">{job.company}</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">{job.country}</span>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium">Agency:</span> {job.agency}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/jobs">
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              View All Jobs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
