import { useState, useRef } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"
import { Link } from "react-router-dom"

export const DemoSection = () => {
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section className="py-24">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">Demo</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            See <span className="gradient-text">ADmyBRAND</span> in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch how our AI-powered suite transforms your marketing workflow 
            from concept to conversion in just minutes.
          </p>
        </div>

        {/* Video Player */}
        <div className="max-w-5xl mx-auto">
          <GlassCard className="overflow-hidden p-2">
            <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg overflow-hidden group">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                src="/videos/admybrand-demo.mp4"
                muted={isMuted}
                autoPlay
                loop
                playsInline
              />

              {/* Mute/Unmute Button */}
              <div className="absolute bottom-4 right-4">
                <Button variant="glass" size="sm" onClick={toggleMute}>
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Demo Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">AI Content Generation</h3>
            <p className="text-muted-foreground">
              Watch as our AI creates compelling ad copy and visuals tailored to your brand voice.
            </p>
          </div>

          <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Multi-Platform Deployment</h3>
            <p className="text-muted-foreground">
              See how campaigns automatically adapt and deploy across all major advertising platforms.
            </p>
          </div>

          <div className="text-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-Time Optimization</h3>
            <p className="text-muted-foreground">
              Experience how our AI continuously optimizes your campaigns for maximum performance.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="glass-panel p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your Marketing?
            </h3>
            <p className="text-muted-foreground mb-6">
              Start your free trial today and experience the power of AI-driven marketing automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Start Free Trial
              </Button>
              <Link to="/schedule-demo">
                <Button variant="outline" size="lg">
                  Schedule Demo Call
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
