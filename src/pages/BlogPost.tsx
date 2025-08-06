import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { ArrowLeft, Calendar, Clock, User } from "lucide-react"
import { blogPosts } from "@/data/blogPosts"

export const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  
  const post = blogPosts.find(p => p.slug === slug)
  
  if (!post) {
    return (
      <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
            <Button onClick={() => navigate("/blog")} variant="outline">
              Back to Blog
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Back Button */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/blog")}
            className="group"
          >
            <ArrowLeft className="h-4 w-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </Button>
        </div>

        <article className="max-w-4xl mx-auto">
          {/* Hero Image */}
          <div className="relative overflow-hidden rounded-2xl mb-8">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="glass-panel px-3 py-1 rounded-full text-sm font-medium text-primary">
                {post.category}
              </span>
            </div>
          </div>

          <GlassCard className="p-8 md:p-12">
            {/* Post Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime} min read</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              {post.title}
            </h1>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {post.excerpt}
              </div>
              
              <div className="space-y-6 text-foreground/90 leading-relaxed">
                {post.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-lg">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Author Bio */}
            <div className="mt-12 pt-8 border-t border-border/20">
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
                  {post.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{post.author}</h3>
                  <p className="text-muted-foreground">
                    Marketing AI Specialist with 5+ years of experience helping brands 
                    leverage artificial intelligence for growth.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Related Posts CTA */}
          <div className="mt-12 text-center">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigate("/blog")}
            >
              Read More Articles
            </Button>
          </div>
        </article>
      </div>
    </div>
  )
}