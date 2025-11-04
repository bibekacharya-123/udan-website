"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, DollarSign, Clock, Building } from "lucide-react"

const jobs = [
  {
    id: 1,
    title: "Registered Nurse",
    company: "Dubai Healthcare City",
    location: "Dubai, UAE",
    salary: "$3,500 - $4,500",
    type: "Full-time",
    country: "UAE",
    salaryRange: "3000-5000",
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Construction Supervisor",
    company: "Qatar Construction Co.",
    location: "Doha, Qatar",
    salary: "$2,800 - $3,200",
    type: "Full-time",
    country: "Qatar",
    salaryRange: "2000-3000",
    posted: "1 day ago",
  },
  {
    id: 3,
    title: "Hotel Manager",
    company: "Marriott International",
    location: "Kuala Lumpur, Malaysia",
    salary: "$2,200 - $2,800",
    type: "Full-time",
    country: "Malaysia",
    salaryRange: "2000-3000",
    posted: "3 days ago",
  },
  {
    id: 4,
    title: "Software Developer",
    company: "Tech Solutions Ltd",
    location: "Sydney, Australia",
    salary: "$5,500 - $7,000",
    type: "Full-time",
    country: "Australia",
    salaryRange: "5000+",
    posted: "1 day ago",
  },
  {
    id: 5,
    title: "Chef",
    company: "Fine Dining Restaurant",
    location: "London, UK",
    salary: "$3,800 - $4,200",
    type: "Full-time",
    country: "UK",
    salaryRange: "3000-5000",
    posted: "4 days ago",
  },
  {
    id: 6,
    title: "Electrician",
    company: "Power Systems Inc",
    location: "Toronto, Canada",
    salary: "$4,200 - $5,000",
    type: "Full-time",
    country: "Canada",
    salaryRange: "3000-5000",
    posted: "2 days ago",
  },
]

export function FeaturedJobs() {
  const [filteredJobs, setFilteredJobs] = useState(jobs)
  const [countryFilter, setCountryFilter] = useState("all")
  const [salaryFilter, setSalaryFilter] = useState("all")

  const handleFilter = () => {
    let filtered = jobs

    if (countryFilter !== "all") {
      filtered = filtered.filter((job) => job.country === countryFilter)
    }

    if (salaryFilter !== "all") {
      filtered = filtered.filter((job) => job.salaryRange === salaryFilter)
    }

    setFilteredJobs(filtered)
  }

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4">Featured Job Opportunities</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover exciting career opportunities with top international employers
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
          <Select value={countryFilter} onValueChange={setCountryFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              <SelectItem value="UAE">UAE</SelectItem>
              <SelectItem value="Qatar">Qatar</SelectItem>
              <SelectItem value="Malaysia">Malaysia</SelectItem>
              <SelectItem value="Australia">Australia</SelectItem>
              <SelectItem value="UK">United Kingdom</SelectItem>
              <SelectItem value="Canada">Canada</SelectItem>
            </SelectContent>
          </Select>

          <Select value={salaryFilter} onValueChange={setSalaryFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Salary Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Salaries</SelectItem>
              <SelectItem value="2000-3000">$2,000 - $3,000</SelectItem>
              <SelectItem value="3000-5000">$3,000 - $5,000</SelectItem>
              <SelectItem value="5000+">$5,000+</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={handleFilter} className="bg-primary hover:bg-primary/90">
            Apply Filters
          </Button>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-card p-6 rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-lg text-card-foreground">{job.title}</h3>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">{job.posted}</span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-muted-foreground text-sm">
                  <Building className="h-4 w-4 mr-2" />
                  {job.company}
                </div>
                <div className="flex items-center text-muted-foreground text-sm">
                  <MapPin className="h-4 w-4 mr-2" />
                  {job.location}
                </div>
                <div className="flex items-center text-muted-foreground text-sm">
                  <DollarSign className="h-4 w-4 mr-2" />
                  {job.salary}
                </div>
                <div className="flex items-center text-muted-foreground text-sm">
                  <Clock className="h-4 w-4 mr-2" />
                  {job.type}
                </div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90">Apply Now</Button>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No jobs found matching your criteria. Please adjust your filters.
            </p>
          </div>
        )}

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            View All Jobs
          </Button>
        </div>
      </div>
    </section>
  )
}
