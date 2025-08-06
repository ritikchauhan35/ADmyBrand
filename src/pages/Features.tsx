import { 
  Brain, 
  BarChart3, 
  Target, 
  TestTube, 
  Network, 
  FileText,
  Zap,
  Shield,
  Clock,
  Users,
  TrendingUp,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { FeatureCard } from "@/components/ui/feature-card"
import { GlassCard } from "@/components/ui/glass-card"
import { Link } from "react-router-dom"

const coreFeatures = [
  {
    icon: Brain,
    title: "AI Ad Generator",
    description: "Create compelling advertisements automatically using advanced machine learning algorithms that understand your brand voice and target audience."
  },
  {
    icon: BarChart3,
    title: "Smart Campaign Analytics",
    description: "Get real-time insights and predictive analytics to optimize your campaigns for maximum ROI and engagement across all channels."
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Leverage AI-powered audience segmentation to reach the right customers at the right time with personalized messaging."
  },
  {
    icon: TestTube,
    title: "Automated A/B Testing",
    description: "Continuously optimize your campaigns with intelligent A/B testing that automatically identifies winning variations."
  },
  {
    icon: Network,
    title: "Multi-channel Integration",
    description: "Seamlessly manage campaigns across social media, email, display, and search platforms from a single unified dashboard."
  },
  {
    icon: FileText,
    title: "Performance Reports",
    description: "Generate comprehensive reports with actionable insights and recommendations to drive your marketing strategy forward."
  }
]

const advancedFeatures = [
  {
    icon: Zap,
    title: "Real-time Optimization",
    description: "AI algorithms continuously monitor and adjust your campaigns in real-time for maximum performance.",
    highlight: "99.9% Uptime"
  },
  {
    icon: Shield,
    title: "Brand Safety",
    description: "Advanced content filtering ensures your ads appear only in brand-safe environments.",
    highlight: "Enterprise Security"
  },
  {
    icon: Clock,
    title: "Automated Scheduling",
    description: "Intelligent scheduling optimizes ad delivery based on audience behavior patterns.",
    highlight: "24/7 Automation"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Built-in collaboration tools with role-based permissions and approval workflows.",
    highlight: "Unlimited Users"
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Forecast campaign performance and identify opportunities before your competitors.",
    highlight: "95% Accuracy"
  },
  {
    icon: Sparkles,
    title: "Creative AI",
    description: "Generate unlimited creative variations with AI-powered design and copywriting.",
    highlight: "Infinite Creativity"
  }
]

export const Features = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Complete Feature Suite</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need for{" "}
            <span className="gradient-text">AI-Powered Marketing</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the comprehensive suite of AI tools designed to revolutionize 
            your marketing workflow and drive unprecedented results.
          </p>
        </div>

        {/* Core Features */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, index) => (
              <div 
                key={feature.title}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Advanced Features */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Advanced Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advancedFeatures.map((feature, index) => (
              <GlassCard 
                key={feature.title}
                className="p-6 hover:bg-glass/60 transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <span className="text-xs text-primary font-medium">{feature.highlight}</span>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Feature Comparison */}
        <div className="mb-20">
          <GlassCard className="p-8">
            <h2 className="text-3xl font-bold text-center mb-8">Why Choose ADmyBRAND?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">10x</div>
                <p className="text-muted-foreground">Faster Campaign Creation</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <p className="text-muted-foreground">Accuracy in Targeting</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">500M+</div>
                <p className="text-muted-foreground">Ads Generated Successfully</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <GlassCard className="p-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Transform Your Marketing?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join 50,000+ marketing professionals who trust ADmyBRAND AI Suite 
              to drive their success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Start Free Trial
              </Button>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}