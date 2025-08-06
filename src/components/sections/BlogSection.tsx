import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { BlogCard, type BlogPost } from "@/components/ui/blog-card"
import { Button } from "@/components/ui/button"

// Mock blog data - in a real app, this would come from your CMS
const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of AI-Powered Marketing: 5 Trends to Watch in 2025",
    excerpt: "Discover how artificial intelligence is revolutionizing marketing strategies and what trends will shape the industry in the coming year.",
    content: "Full article content would go here...",
    author: "Sarah Johnson",
    publishedAt: "2024-12-15",
    readTime: 8,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    category: "AI Trends",
    slug: "future-ai-powered-marketing-2025"
  },
  {
    id: "2",
    title: "How to Create Converting Ad Copy with AI in Under 5 Minutes",
    excerpt: "Step-by-step guide to using AI tools for writing high-converting advertisement copy that drives results.",
    content: "Full article content would go here...",
    author: "Mike Chen",
    publishedAt: "2024-12-10",
    readTime: 6,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop",
    category: "Tutorial",
    slug: "ai-ad-copy-guide"
  },
  {
    id: "3",
    title: "Case Study: How TechStartup Increased CTR by 340% Using ADmyBRAND",
    excerpt: "Real-world success story showing how our AI suite transformed a struggling campaign into a conversion machine.",
    content: "Full article content would go here...",
    author: "Lisa Rodriguez",
    publishedAt: "2024-12-08",
    readTime: 12,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    category: "Case Study",
    slug: "techstartup-ctr-increase-case-study"
  },
  {
    id: "4",
    title: "Multi-Channel Marketing: Orchestrating Campaigns Across Platforms",
    excerpt: "Learn how to maintain consistent messaging while adapting your content for different social media platforms and channels.",
    content: "Full article content would go here...",
    author: "David Park",
    publishedAt: "2024-12-05",
    readTime: 10,
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    category: "Strategy",
    slug: "multi-channel-marketing-guide"
  },
  {
    id: "5",
    title: "Data Privacy and AI Marketing: Best Practices for 2025",
    excerpt: "Navigate the evolving landscape of data privacy regulations while leveraging AI for personalized marketing campaigns.",
    content: "Full article content would go here...",
    author: "Emma Thompson",
    publishedAt: "2024-12-03",
    readTime: 7,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    category: "Privacy",
    slug: "data-privacy-ai-marketing-2025"
  },
  {
    id: "6",
    title: "A/B Testing Made Simple: AI-Powered Campaign Optimization",
    excerpt: "Discover how artificial intelligence can automate and enhance your A/B testing process for better campaign performance.",
    content: "Full article content would go here...",
    author: "Alex Johnson",
    publishedAt: "2024-11-30",
    readTime: 9,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    category: "Optimization",
    slug: "ai-ab-testing-guide"
  }
]

export const BlogSection = () => {
  const navigate = useNavigate()
  const [visiblePosts, setVisiblePosts] = useState(6)
  
  const handleLoadMore = () => {
    setVisiblePosts(prev => prev + 3)
  }

  const handleReadMore = (slug: string) => {
    navigate(`/blog/${slug}`)
  }

  const featuredPost = blogPosts[0]
  const otherPosts = blogPosts.slice(1, visiblePosts)

  return (
    <section className="py-24 bg-gradient-to-b from-secondary/10 to-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">Blog</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Latest{" "}
            <span className="gradient-text">Insights</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay ahead of the curve with expert insights, tutorials, and success stories 
            from the world of AI-powered marketing.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Featured Post */}
          <div className="md:col-span-2 lg:col-span-2">
            <BlogCard 
              post={featuredPost} 
              featured={true}
              onReadMore={handleReadMore}
            />
          </div>
          
          {/* Other Posts */}
          {otherPosts.map((post, index) => (
            <div 
              key={post.id}
              className="animate-fade-in"
              style={{ animationDelay: `${(index + 1) * 0.1}s` }}
            >
              <BlogCard 
                post={post}
                onReadMore={handleReadMore}
              />
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visiblePosts < blogPosts.length && (
          <div className="text-center">
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleLoadMore}
              className="hover:scale-105 transition-transform"
            >
              Load More Articles
            </Button>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-20 text-center">
          <div className="glass-panel p-8 md:p-12 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Never Miss an Update
            </h3>
            <p className="text-muted-foreground mb-6">
              Get the latest AI marketing insights delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border/50 bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="hero" size="lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
