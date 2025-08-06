import * as React from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { GlassCard } from "./glass-card"

export interface Testimonial {
  name: string
  role: string
  company: string
  content: string
  rating: number
  avatar?: string
}

export interface TestimonialCarouselProps {
  testimonials: Testimonial[]
  className?: string
}

const TestimonialCarousel = React.forwardRef<HTMLDivElement, TestimonialCarouselProps>(
  ({ testimonials, className }, ref) => {
    const [currentIndex, setCurrentIndex] = React.useState(0)
    
    const goToPrevious = () => {
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
      )
    }
    
    const goToNext = () => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      )
    }
    
    React.useEffect(() => {
      const timer = setInterval(goToNext, 5000)
      return () => clearInterval(timer)
    }, [])
    
    if (!testimonials.length) return null
    
    const currentTestimonial = testimonials[currentIndex]
    
    return (
      <div ref={ref} className={cn("relative max-w-4xl mx-auto", className)}>
        <GlassCard className="p-8 md:p-12">
          <div className="text-center">
            {/* Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-5 w-5",
                    i < currentTestimonial.rating
                      ? "text-yellow-400 fill-current"
                      : "text-muted-foreground"
                  )}
                />
              ))}
            </div>
            
            {/* Content */}
            <blockquote className="text-xl md:text-2xl mb-8 leading-relaxed">
              "{currentTestimonial.content}"
            </blockquote>
            
            {/* Author */}
            <div className="flex items-center justify-center space-x-4">
              {currentTestimonial.avatar && (
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-12 h-12 rounded-full"
                />
              )}
              <div className="text-left">
                <div className="font-semibold">{currentTestimonial.name}</div>
                <div className="text-muted-foreground text-sm">
                  {currentTestimonial.role} at {currentTestimonial.company}
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
        
        {/* Navigation */}
        <div className="flex justify-center mt-8 space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevious}
            className="glass-panel"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          {/* Dots */}
          <div className="flex items-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30"
                )}
              />
            ))}
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNext}
            className="glass-panel"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    )
  }
)
TestimonialCarousel.displayName = "TestimonialCarousel"

export { TestimonialCarousel }