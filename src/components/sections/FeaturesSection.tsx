import { 
  Brain, 
  BarChart3, 
  Target, 
  TestTube, 
  Network, 
  FileText 
} from "lucide-react"
import { FeatureCard } from "@/components/ui/feature-card"
import { Link } from "react-router-dom"

const features = [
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

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-card">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Powerful AI Tools for{" "}
            <span className="gradient-text">Modern Marketing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to create, optimize, and scale your marketing campaigns 
            with the power of artificial intelligence.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="animate-slide-up"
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
        
        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to experience the future of marketing?
          </p>
          <div className="flex justify-center">
            <Link to="/features">
              <button className="glass-panel px-8 py-4 rounded-lg hover:bg-glass/60 transition-all duration-300 group">
                <span className="text-lg font-semibold gradient-text">
                  Explore All Features →
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}