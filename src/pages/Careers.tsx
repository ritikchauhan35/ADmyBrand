import { MapPin, Clock, Users, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"

const openPositions = [
  {
    title: "Senior AI/ML Engineer",
    department: "Engineering",
    location: "San Francisco, CA / Remote",
    type: "Full-time",
    description: "Join our AI team to develop cutting-edge machine learning models for marketing automation.",
    requirements: ["5+ years ML experience", "Python/TensorFlow", "PhD preferred"]
  },
  {
    title: "Product Marketing Manager",
    department: "Marketing",
    location: "New York, NY / Remote",
    type: "Full-time",
    description: "Lead go-to-market strategies for our AI-powered marketing suite.",
    requirements: ["3+ years product marketing", "B2B SaaS experience", "Marketing automation knowledge"]
  },
  {
    title: "Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Build beautiful, responsive user interfaces using React and modern web technologies.",
    requirements: ["React/TypeScript", "3+ years frontend", "Design system experience"]
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Austin, TX / Remote",
    type: "Full-time",
    description: "Help our customers achieve maximum value from our AI marketing platform.",
    requirements: ["2+ years customer success", "SaaS experience", "Excellent communication"]
  },
  {
    title: "Data Scientist",
    department: "Data",
    location: "Seattle, WA / Remote",
    type: "Full-time",
    description: "Analyze customer data to improve our AI models and provide actionable insights.",
    requirements: ["PhD in relevant field", "Python/R", "Marketing analytics experience"]
  }
]

const benefits = [
  "Competitive salary & equity",
  "Comprehensive health coverage",
  "Unlimited PTO",
  "Remote-first culture",
  "Learning & development budget",
  "State-of-the-art equipment",
  "Team retreats & events",
  "Flexible working hours"
]

const departments = [
  { name: "Engineering", count: 45, color: "blue" },
  { name: "Product", count: 12, color: "green" },
  { name: "Marketing", count: 18, color: "purple" },
  { name: "Sales", count: 25, color: "orange" },
  { name: "Customer Success", count: 20, color: "pink" },
  { name: "Data", count: 15, color: "teal" }
]

export const Careers = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Join the{" "}
            <span className="gradient-text">Future</span>
            {" "}of Marketing
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Help us build the next generation of AI-powered marketing tools. 
            Work with brilliant minds, cutting-edge technology, and make a real impact.
          </p>
        </div>

        {/* Company Culture */}
        <div className="mb-20">
          <GlassCard className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Why ADmyBRAND?</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We're not just building software—we're revolutionizing how businesses 
                    connect with their customers. Our team of 150+ talented individuals 
                    across 25 countries shares a passion for innovation and excellence.
                  </p>
                  <p>
                    At ADmyBRAND, you'll work on challenging problems with real-world impact, 
                    collaborate with industry experts, and have the freedom to shape the 
                    future of AI-powered marketing.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">Our Teams</h3>
                <div className="grid grid-cols-2 gap-4">
                  {departments.map((dept) => (
                    <div key={dept.name} className="glass-panel p-4 rounded-lg">
                      <div className="text-lg font-semibold">{dept.name}</div>
                      <div className="text-sm text-muted-foreground">{dept.count} people</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Benefits */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Benefits & Perks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <GlassCard 
                key={benefit}
                className="p-6 text-center hover:bg-glass/60 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className="font-medium">{benefit}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Open Positions */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Open Positions</h2>
          <div className="space-y-6">
            {openPositions.map((position, index) => (
              <GlassCard 
                key={position.title}
                className="p-6 hover:bg-glass/60 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold">{position.title}</h3>
                      <Badge variant="secondary">{position.department}</Badge>
                    </div>
                    
                    <div className="flex items-center gap-6 text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{position.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">{position.type}</span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{position.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {position.requirements.map((req) => (
                        <Badge key={req} variant="outline" className="text-xs">
                          {req}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="lg:ml-6">
                    <Button variant="hero" size="lg">
                      Apply Now
                    </Button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* No Open Position */}
        <div className="text-center">
          <GlassCard className="p-12 max-w-2xl mx-auto">
            <Users className="h-16 w-16 mx-auto mb-6 text-primary" />
            <h2 className="text-2xl font-bold mb-4">
              Don't See Your Role?
            </h2>
            <p className="text-muted-foreground mb-6">
              We're always looking for exceptional talent. Send us your resume 
              and tell us how you'd like to contribute to our mission.
            </p>
            <Button variant="outline" size="lg">
              Send Us Your Resume
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}