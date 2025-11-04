import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, MessageSquare, Users, Globe, Send, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Head Office",
      details: ["Kathmandu, Nepal", "Thamel, Ward No. 29", "P.O. Box: 12345"],
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["+977-1-4567890", "+977-9876543210", "Toll Free: 1800-123-456"],
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: ["info@udaannepal.com", "support@udaannepal.com", "careers@udaannepal.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM", "Sunday: Closed"],
    },
  ]

  const offices = [
    {
      country: "Nepal",
      city: "Kathmandu",
      address: "Thamel, Ward No. 29, Kathmandu 44600",
      phone: "+977-1-4567890",
      email: "kathmandu@udaannepal.com",
    },
    {
      country: "UAE",
      city: "Dubai",
      address: "Business Bay, Dubai, UAE",
      phone: "+971-4-1234567",
      email: "dubai@udaannepal.com",
    },
    {
      country: "Qatar",
      city: "Doha",
      address: "West Bay, Doha, Qatar",
      phone: "+974-4444-5555",
      email: "doha@udaannepal.com",
    },
    {
      country: "Malaysia",
      city: "Kuala Lumpur",
      address: "KLCC, Kuala Lumpur, Malaysia",
      phone: "+60-3-1234567",
      email: "kl@udaannepal.com",
    },
  ]

  const inquiryTypes = [
    { value: "job-seeker", label: "Job Seeker Inquiry" },
    { value: "employer", label: "Employer Services" },
    { value: "partnership", label: "Partnership Opportunity" },
    { value: "support", label: "Technical Support" },
    { value: "media", label: "Media & Press" },
    { value: "other", label: "Other" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            Get In Touch
          </Badge>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">We're Here to Help</h1>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
            Have questions about our services? Need support with your application? Our dedicated team is ready to assist
            you on your international career journey.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Send Us a Message</h2>
              <Card>
                <CardContent className="p-6">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Enter your first name" />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Enter your last name" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="Enter your email" />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" placeholder="Enter your phone number" />
                    </div>

                    <div>
                      <Label htmlFor="inquiryType">Inquiry Type</Label>
                      <select id="inquiryType" className="w-full p-2 border border-input rounded-md bg-background">
                        <option value="">Select inquiry type</option>
                        {inquiryTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" placeholder="Tell us how we can help you..." rows={5} />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-muted-foreground text-sm">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Contact Options */}
              <div className="mt-8">
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">Quick Contact Options</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center bg-transparent">
                    <MessageSquare className="w-6 h-6 mb-2" />
                    <span className="text-sm">Live Chat</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center bg-transparent">
                    <Phone className="w-6 h-6 mb-2" />
                    <span className="text-sm">Call Now</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Our Global Offices</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              With offices across multiple countries, we're always close to you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="font-serif text-lg">{office.city}</CardTitle>
                  <CardDescription>{office.country}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p>{office.address}</p>
                    <p className="font-medium">{office.phone}</p>
                    <p className="text-primary">{office.email}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Common Questions</h2>
            <p className="text-xl text-muted-foreground">Quick answers to frequently asked questions.</p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-2" />
                  How quickly can I expect a response?
                </h3>
                <p className="text-muted-foreground">
                  We typically respond to all inquiries within 24 hours during business days. For urgent matters, please
                  call our hotline.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-2" />
                  Do you provide support in multiple languages?
                </h3>
                <p className="text-muted-foreground">
                  Yes, our support team can assist you in Nepali, English, Hindi, and Arabic to better serve our global
                  community.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-2" />
                  Can I schedule a consultation?
                </h3>
                <p className="text-muted-foreground">
                  We offer free consultation sessions to discuss your career goals and how we can help you achieve them.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="w-16 h-16 mx-auto mb-6 text-secondary" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-primary-foreground/80 mb-8">
            Don't wait any longer. Connect with us today and take the first step towards your international career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Get Started Now
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
            >
              Schedule Call
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
