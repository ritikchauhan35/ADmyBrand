import { useState } from "react"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoPlayerDialog } from "@/components/ui/video-player-dialog"
import { ComingSoonDialog } from "@/components/ui/coming-soon-dialog"
import heroBg from "@/assets/hero-bg.jpg"

export const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false)

  return (
    <>
      <VideoPlayerDialog 
        open={isVideoOpen} 
        onOpenChange={setIsVideoOpen}
      />
      <ComingSoonDialog 
        open={isComingSoonOpen} 
        onOpenChange={setIsComingSoonOpen}
      />
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-1">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-glow opacity-30 rounded-full animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full animate-glow-pulse" />
      </div>
      
      {/* Content */}
      <div className="container-custom relative z-10 text-center">
        <div className="max-w-5xl mx-auto animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium">Powered by Advanced AI Technology</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Revolutionize Your Marketing with{" "}
            <span className="gradient-text">AI-Powered Precision</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
            Transform your marketing campaigns with intelligent automation, data-driven insights, 
            and personalized customer experiences that drive real results.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="xl" 
              className="group"
              onClick={() => setIsComingSoonOpen(true)}
            >
              Try the AI Suite Free
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button 
              variant="glass" 
              size="xl" 
              className="group"
              onClick={() => setIsVideoOpen(true)}
            >
              <Play className="h-5 w-5 mr-2" />
              Watch Demo
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-16 flex flex-col items-center">
            <p className="text-sm text-muted-foreground mb-6">
              Trusted by 50,000+ marketing professionals worldwide
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 opacity-60">
              <div className="glass-panel px-4 sm:px-6 py-3 rounded-lg text-center">
                <span className="font-semibold text-sm sm:text-base">500M+</span>
                <br />
                <span className="text-xs text-muted-foreground">Ads Generated</span>
              </div>
              <div className="glass-panel px-4 sm:px-6 py-3 rounded-lg text-center">
                <span className="font-semibold text-sm sm:text-base">95%</span>
                <br />
                <span className="text-xs text-muted-foreground">Accuracy Rate</span>
              </div>
              <div className="glass-panel px-4 sm:px-6 py-3 rounded-lg text-center">
                <span className="font-semibold text-sm sm:text-base">3x</span>
                <br />
                <span className="text-xs text-muted-foreground">ROI Increase</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
    </>
  )
}