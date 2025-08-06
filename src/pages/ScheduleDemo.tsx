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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle, Calendar, Clock, User, Building2, Users } from "lucide-react"

const demoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  company: z.string().min(1, "Company name is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  teamSize: z.string().min(1, "Please select your team size"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  preferredTime: z.string().min(1, "Please select a preferred time"),
  message: z.string().optional(),
})

type DemoFormData = z.infer<typeof demoSchema>

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM"
]

const teamSizes = [
  "1-5 people",
  "6-20 people", 
  "21-50 people",
  "51-100 people",
  "100+ people"
]

export const ScheduleDemo = () => {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<DemoFormData>({
    resolver: zodResolver(demoSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      jobTitle: "",
      teamSize: "",
      preferredDate: "",
      preferredTime: "",
      message: "",
    },
  })

  const onSubmit = async (data: DemoFormData) => {
    setIsLoading(true)
    
    // Mock submission delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log("Demo scheduled:", data)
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
              <h1 className="text-3xl font-bold mb-4">Demo Scheduled!</h1>
              <p className="text-muted-foreground mb-8">
                Thank you for scheduling a demo with us. You'll receive a calendar 
                invitation within the next few minutes with all the details.
              </p>
              <div className="glass-panel p-6 rounded-lg mb-8">
                <h3 className="font-semibold mb-4">What to Expect:</h3>
                <ul className="text-left space-y-2 text-muted-foreground">
                  <li>• Personalized 30-minute demo session</li>
                  <li>• Live Q&A with our product experts</li>
                  <li>• Custom solution recommendations</li>
                  <li>• Exclusive trial access and pricing</li>
                </ul>
              </div>
              <Button 
                onClick={() => setIsSubmitted(false)}
                variant="outline"
              >
                Schedule Another Demo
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
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Schedule Demo</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            See ADmyBRAND{" "}
            <span className="gradient-text">in Action</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Book a personalized demo to discover how ADmyBRAND AI Suite can 
            transform your marketing campaigns and drive exceptional results.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <GlassCard className="p-8 md:p-12">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2">
                          <User className="h-4 w-4" />
                          <span>First Name *</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your first name"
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
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your last name"
                            variant="glass"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Email *</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="Enter your business email"
                          variant="glass"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Company Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4" />
                          <span>Company *</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Enter your company name"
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
                    name="jobTitle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Title *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., Marketing Director"
                            variant="glass"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="teamSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>Team Size *</span>
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="glass-panel border-glass-border bg-glass/20">
                            <SelectValue placeholder="Select your team size" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {teamSizes.map((size) => (
                            <SelectItem key={size} value={size}>
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Scheduling Preferences */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="preferredDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>Preferred Date *</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            type="date"
                            variant="glass"
                            min={new Date().toISOString().split('T')[0]}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="preferredTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>Preferred Time *</span>
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="glass-panel border-glass-border bg-glass/20">
                              <SelectValue placeholder="Select preferred time" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Specific Questions or Requirements</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your marketing goals or any specific features you'd like to see..."
                          className="glass-panel border-glass-border bg-glass/20 min-h-[100px] resize-none"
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
                  {isLoading ? "Scheduling Demo..." : "Schedule My Demo"}
                </Button>
              </form>
            </Form>

            {/* Demo Information */}
            <div className="mt-12 pt-8 border-t border-border/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4">What You'll Get:</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• 30-minute personalized demo</li>
                    <li>• Live Q&A session</li>
                    <li>• Custom implementation plan</li>
                    <li>• Exclusive trial access</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-4">Demo Details:</h3>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Duration: 30 minutes</li>
                    <li>• Format: Video call</li>
                    <li>• Languages: English, Spanish</li>
                    <li>• Timezone: Automatically adjusted</li>
                  </ul>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}