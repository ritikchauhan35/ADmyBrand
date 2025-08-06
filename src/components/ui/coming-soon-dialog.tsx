import * as React from "react"
import { useState } from "react"
import { Mail, Sparkles, ArrowRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

interface ComingSoonDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const ComingSoonDialog = ({ open, onOpenChange }: ComingSoonDialogProps) => {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    // Simulate email submission
    setIsSubmitted(true)
    toast.success("You're on the waitlist! We'll notify you when we launch.")
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setEmail("")
      onOpenChange(false)
    }, 3000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md mx-auto">
        <div className="text-center">
          {/* Animated Icon */}
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-6 animate-pulse">
            <Sparkles className="h-8 w-8 text-primary-foreground" />
          </div>
          
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold gradient-text mb-2">
              Coming Soon!
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground">
              Our AI Suite is in final development. Join our exclusive waitlist to be the first to experience the future of marketing automation.
            </DialogDescription>
          </DialogHeader>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full group"
                disabled={!email}
              >
                Join Waitlist
                <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <p className="text-xs text-muted-foreground">
                Be among the first 1,000 users to get <span className="font-semibold text-primary">50% off</span> for life
              </p>
            </form>
          ) : (
            <div className="mt-8 p-6 glass-panel rounded-lg">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-6 h-6 bg-green-500 rounded-full animate-ping" />
              </div>
              <h3 className="font-semibold text-green-400 mb-2">You're in!</h3>
              <p className="text-sm text-muted-foreground">
                We'll notify you as soon as the AI Suite is ready.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}