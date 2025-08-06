import { Search, Book, MessageCircle, Video, FileText, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GlassCard } from "@/components/ui/glass-card"
import { Link } from "react-router-dom"

const helpCategories = [
  {
    icon: Book,
    title: "Getting Started",
    description: "Learn the basics of ADmyBRAND AI Suite",
    articles: 12
  },
  {
    icon: MessageCircle,
    title: "Campaign Management",
    description: "Create and optimize your marketing campaigns",
    articles: 18
  },
  {
    icon: Video,
    title: "AI Features",
    description: "Understand how our AI tools work",
    articles: 15
  },
  {
    icon: FileText,
    title: "Integrations",
    description: "Connect with your favorite tools",
    articles: 8
  },
  {
    icon: HelpCircle,
    title: "Troubleshooting",
    description: "Resolve common issues and errors",
    articles: 22
  }
]

const popularArticles = [
  "How to create your first AI-generated campaign",
  "Setting up multi-platform integrations",
  "Understanding campaign analytics and metrics",
  "Optimizing targeting with AI recommendations",
  "Troubleshooting common setup issues"
]

export const Help = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            How can we{" "}
            <span className="gradient-text">help</span>
            {" "}you?
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Find answers, tutorials, and resources to get the most out of ADmyBRAND AI Suite.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                variant="glass"
                placeholder="Search for help articles, tutorials, or features..."
                className="pl-12 h-14 text-lg"
              />
            </div>
          </div>
        </div>

        {/* Help Categories */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {helpCategories.map((category, index) => (
              <GlassCard 
                key={category.title}
                className="p-6 hover:bg-glass/60 transition-all duration-300 cursor-pointer group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                <p className="text-muted-foreground mb-4">{category.description}</p>
                <div className="text-sm text-primary font-medium">
                  {category.articles} articles
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Popular Articles */}
        <div className="mb-20">
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold mb-6">Popular Articles</h2>
            <div className="space-y-4">
              {popularArticles.map((article, index) => (
                <div 
                  key={article}
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-glass/40 transition-colors duration-300 cursor-pointer"
                >
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">{index + 1}</span>
                  </div>
                  <span className="text-foreground hover:text-primary transition-colors duration-300">
                    {article}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Contact Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassCard className="p-8 text-center">
            <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Still Need Help?</h3>
            <p className="text-muted-foreground mb-6">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="lg">
                Contact Support
              </Button>
            </Link>
          </GlassCard>

          <GlassCard className="p-8 text-center">
            <Video className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Video Tutorials</h3>
            <p className="text-muted-foreground mb-6">
              Watch step-by-step video guides to master ADmyBRAND features.
            </p>
            <Button variant="outline" size="lg">
              Watch Tutorials
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}