import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { BlogCard } from "@/components/ui/blog-card"
import { Button } from "@/components/ui/button"
import { blogPosts } from "@/data/blogPosts"

export const Blog = () => {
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
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-secondary/10 to-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">Blog</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Latest{" "}
            <span className="gradient-text">Insights</span>
          </h1>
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
    </div>
  )
}
