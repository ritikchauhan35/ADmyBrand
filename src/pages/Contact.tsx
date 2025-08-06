import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { GlassCard } from "@/components/ui/glass-card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { CheckCircle, Mail, MessageSquare, User } from "lucide-react"

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters long"),
})

type ContactFormData = z.infer<typeof contactSchema>

export const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true)
    
    // Mock submission delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log("Contact form submitted:", data)
    setIsSubmitted(true)
    setIsLoading(false)
    form.reset()
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <GlassCard className="p-12">
              <CheckCircle className="h-16 w-16 text-accent-secondary mx-auto mb-6" />
              <h1 className="text-3xl font-bold mb-4">Thank You!</h1>
              <p className="text-muted-foreground mb-8">
                Your message has been sent successfully. We'll get back to you within 24 hours.
              </p>
              <Button 
                onClick={() => setIsSubmitted(false)}
                variant="outline"
              >
                Send Another Message
              </Button>
            </GlassCard>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <Mail className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Contact Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get in{" "}
            <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about ADmyBRAND AI Suite? We're here to help you transform 
            your marketing with the power of artificial intelligence.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <GlassCard className="p-8 md:p-12">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Name *</span>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter your full name"
                          variant="glass"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <span>Email *</span>
                      </FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="Enter your email address"
                          variant="glass"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="What's this about? (optional)"
                          variant="glass"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>Message *</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us how we can help you..."
                          className="glass-panel border-glass-border bg-glass/20 min-h-[120px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  variant="hero" 
                  size="lg"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>

            {/* Contact Info */}
            <div className="mt-12 pt-8 border-t border-border/20">
              <div className="text-center">
                <h3 className="font-semibold mb-4">Other Ways to Reach Us</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>📧 hello@admybrand.ai</p>
                  <p>📞 +1 (555) 123-4567</p>
                  <p>🏢 123 AI Innovation St, Tech City, TC 12345</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}