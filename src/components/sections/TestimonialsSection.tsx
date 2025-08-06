import { TestimonialCarousel } from "@/components/ui/testimonial-carousel"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Marketing Director",
    company: "TechFlow Inc",
    content: "ADmyBRAND AI Suite has transformed our marketing efficiency. We've seen a 340% increase in campaign performance and saved 15 hours per week on content creation.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b131?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
  },
  {
    name: "Marcus Rodriguez",
    role: "CMO",
    company: "GrowthLabs",
    content: "The AI-powered insights are incredible. We can now predict campaign success with 95% accuracy and optimize in real-time. It's like having a data scientist on our team 24/7.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
  },
  {
    name: "Emily Johnson",
    role: "Digital Marketing Lead",
    company: "StartupX",
    content: "As a small team, we needed tools that could scale with us. ADmyBRAND's automation features let us compete with much larger companies while maintaining our personal touch.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
  },
  {
    name: "David Park",
    role: "Performance Marketing Manager",
    company: "RetailGiant",
    content: "The multi-channel integration is seamless. We manage campaigns across 12 platforms from one dashboard, and the AI automatically optimizes budgets based on performance.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
  }
]

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-card to-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Trusted by{" "}
            <span className="gradient-text">Marketing Leaders</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how marketing teams around the world are achieving unprecedented 
            results with our AI-powered platform.
          </p>
        </div>
        
        {/* Testimonial Carousel */}
        <TestimonialCarousel testimonials={testimonials} />
        
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mt-20">
          <div className="text-center glass-panel p-4 sm:p-6 rounded-lg">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">50,000+</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Active Users</div>
          </div>
          <div className="text-center glass-panel p-4 sm:p-6 rounded-lg">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">500M+</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Ads Generated</div>
          </div>
          <div className="text-center glass-panel p-4 sm:p-6 rounded-lg">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">95%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div className="text-center glass-panel p-4 sm:p-6 rounded-lg">
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-2">3.2x</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Average ROI</div>
          </div>
        </div>
      </div>
    </section>
  )
}