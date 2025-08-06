import { Users, Target, Award, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Link } from "react-router-dom"

const stats = [
  { label: "Founded", value: "2020" },
  { label: "Team Members", value: "150+" },
  { label: "Countries", value: "25+" },
  { label: "Happy Customers", value: "50,000+" }
]

const values = [
  {
    icon: Users,
    title: "Customer First",
    description: "Every decision we make is guided by what's best for our customers and their success."
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We push the boundaries of AI technology to create solutions that didn't exist before."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in everything we do, from code to customer service."
  },
  {
    icon: Zap,
    title: "Speed",
    description: "We move fast to deliver value quickly while maintaining quality and reliability."
  }
]

export const About = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About{" "}
            <span className="gradient-text">ADmyBRAND</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're on a mission to democratize AI-powered marketing and help businesses 
            of all sizes achieve extraordinary results through intelligent automation.
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-20">
          <GlassCard className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2020 by a team of AI researchers and marketing experts, 
                    ADmyBRAND emerged from a simple observation: marketing teams were 
                    spending 80% of their time on repetitive tasks instead of strategic thinking.
                  </p>
                  <p>
                    We believed artificial intelligence could change this. Our founders, 
                    coming from backgrounds at Google, Meta, and leading marketing agencies, 
                    combined their expertise to create an AI suite that doesn't just automate 
                    tasks—it augments human creativity.
                  </p>
                  <p>
                    Today, ADmyBRAND powers marketing campaigns for over 50,000 businesses 
                    worldwide, from startups to Fortune 500 companies, helping them achieve 
                    better results with less effort.
                  </p>
                </div>
              </div>
              <div className="glass-panel p-8 rounded-lg">
                <h3 className="text-xl font-semibold mb-6">Company Stats</h3>
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Mission & Vision */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To empower every marketer with AI-powered tools that amplify human 
                creativity and deliver exceptional results. We believe great marketing 
                happens when humans and AI work together seamlessly.
              </p>
            </GlassCard>
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground">
                A world where every business, regardless of size or resources, has 
                access to enterprise-level marketing intelligence that drives growth 
                and creates meaningful connections with customers.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <GlassCard 
                key={value.title}
                className="p-6 text-center hover:bg-glass/60 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <GlassCard className="p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're always looking for passionate individuals who want to shape 
              the future of AI-powered marketing. Join us in building something extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/careers">
                <Button variant="hero" size="lg">
                  View Open Positions
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}