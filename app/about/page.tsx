import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Globe, Heart, Target, Shield, Handshake, Plane, Home, CheckCircle } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Dignity & Respect",
      description:
        "Every Nepali worker deserves to pursue opportunities abroad with dignity, free from exploitation and fraud.",
    },
    {
      icon: Shield,
      title: "Trust & Transparency",
      description:
        "Direct connections with licensed agencies, eliminating middlemen and ensuring transparent processes.",
    },
    {
      icon: Globe,
      title: "Global Opportunities",
      description: "Connecting skilled Nepali workers with genuine international job opportunities worldwide.",
    },
    {
      icon: Home,
      title: "Accessible from Home",
      description: "Apply for jobs, create CVs, and explore opportunities from the comfort of your own home.",
    },
  ]

  const team = [
    {
      name: "Rajesh Sharma",
      role: "Founder & CEO",
      description: "15+ years in international recruitment with expertise in Nepal-Gulf employment corridors.",
    },
    {
      name: "Priya Thapa",
      role: "Head of Operations",
      description: "Former HR director with deep understanding of cross-cultural workforce management.",
    },
    {
      name: "Amit Kumar",
      role: "Technology Director",
      description: "Tech entrepreneur focused on building scalable platforms for emerging markets.",
    },
    {
      name: "Sarah Johnson",
      role: "International Relations",
      description: "Global partnerships expert with network across 25+ countries.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              About Udaan Nepal
            </Badge>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Empowering Dreams, Restoring Trust</h1>
            <p className="text-xl text-primary-foreground/80 mb-8">
              Every year, thousands of Nepali men and women leave their homes with the dream of spreading their wings
              and flying toward a brighter future for themselves and their families.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6">
                Their sacrifices and dedication fuel Nepal's economy through the remittances they send back, yet the
                journey to becoming a migrant worker has not always been easy.
              </p>

              <p className="text-lg text-muted-foreground mb-6">
                Too often, applicants have had to rely on sub-agents facing exploitation and fraud also the burden of
                traveling long distances from their home to major cities of Nepal just to get reliable information from
                the Agencies. Many have lost their hard-earned savings to dishonest practices, while genuine licensed
                manpower agencies have seen their reputations damaged despite their best efforts.
              </p>

              <div className="bg-primary/5 p-8 rounded-lg my-8">
                <h2 className="font-serif text-2xl font-bold text-primary mb-4 flex items-center">
                  <Plane className="w-8 h-8 mr-3" />
                  Udaan Nepal was born to change this.
                </h2>
                <p className="text-lg text-muted-foreground">
                  Our web application connects applicants directly with licensed manpower agencies, giving them safe and
                  transparent access to genuine job opportunities. From the comfort of their own home, workers can
                  explore vacancies that match their skills and qualifications, instantly create CVs, and apply with
                  confidence completely free of cost.
                </p>
              </div>

              <p className="text-lg text-muted-foreground mb-6">
                For manpower agencies, Udaan Nepal safeguards their reputation, strengthens relationships with hiring
                companies abroad, and makes it easier to reach deserving candidates across Nepal.
              </p>

              <p className="text-lg text-muted-foreground mb-8">
                But Udaan Nepal is more than just a platform. It is a movement to restore dignity, trust, and hope for
                our migrant workers — the true heroes of our nation's economy. We believe every Nepali deserves the
                chance to take flight toward their dreams, while uplifting their families, their communities, and our
                country.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <Card className="p-8">
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-primary mr-3" />
                <h2 className="font-serif text-3xl font-bold text-foreground">Our Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                To create a future where every Nepali migrant worker can pursue opportunities abroad with dignity,
                safety, and trust — free from exploitation, empowered with information, and supported by a transparent
                system that uplifts individuals, families, and the nation.
              </p>
            </Card>

            <Card className="p-8">
              <div className="flex items-center mb-6">
                <CheckCircle className="w-8 h-8 text-primary mr-3" />
                <h2 className="font-serif text-3xl font-bold text-foreground">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Our mission is to empower Nepali migrant workers by giving them free, direct, and reliable access to
                licensed manpower agencies and genuine international job opportunities. We are committed to eliminating
                the risks of exploitation by removing the dependency on sub-agents and middlemen, while ensuring that
                workers can apply with confidence from the comfort of their homes. At the same time, we strive to
                strengthen the reputation of manpower agencies, build lasting trust with global hiring companies, and
                contribute to Nepal's economic growth by supporting the backbone of our nation — our hardworking migrant
                workforce.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and every decision we make.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-2 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-muted-foreground">Lives Transformed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Partner Companies</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <div className="text-muted-foreground">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate professionals dedicated to transforming the global recruitment landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Handshake className="w-16 h-16 mx-auto mb-6 text-secondary" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-xl text-primary-foreground/80 mb-8">
            Whether you're seeking opportunities or looking for talent, become part of our global community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Get Started Today
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
