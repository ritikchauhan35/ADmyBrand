import * as React from "react"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  readTime: number
  image: string
  category: string
  slug: string
}

interface BlogCardProps {
  post: BlogPost
  featured?: boolean
  onReadMore?: (slug: string) => void
}

export const BlogCard = ({ post, featured = false, onReadMore }: BlogCardProps) => {
  const handleReadMore = () => {
    onReadMore?.(post.slug)
  }

  return (
    <GlassCard 
      className={`group overflow-hidden transition-all duration-300 hover:scale-105 ${
        featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      <div className="relative overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-110 ${
            featured ? 'h-64 md:h-80' : 'h-48'
          }`}
        />
        <div className="absolute top-4 left-4">
          <span className="glass-panel px-3 py-1 rounded-full text-xs font-medium text-primary">
            {post.category}
          </span>
        </div>
      </div>
      
      <div className={`p-6 ${featured ? 'md:p-8' : ''}`}>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{post.readTime} min read</span>
          </div>
        </div>
        
        <h3 className={`font-bold mb-3 line-clamp-2 ${
          featured ? 'text-2xl md:text-3xl' : 'text-xl'
        }`}>
          {post.title}
        </h3>
        
        <p className={`text-muted-foreground mb-6 line-clamp-3 ${
          featured ? 'text-lg' : ''
        }`}>
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">{post.author}</span>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={handleReadMore}
            className="group/btn"
          >
            Read More
            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </div>
      </div>
    </GlassCard>
  )
}