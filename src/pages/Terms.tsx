import { FileText, Shield, AlertTriangle, Scale } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"

const keyPoints = [
  {
    icon: FileText,
    title: "Service Agreement",
    description: "Terms governing your use of ADmyBRAND AI Suite"
  },
  {
    icon: Shield,
    title: "User Responsibilities",
    description: "Your obligations when using our platform"
  },
  {
    icon: AlertTriangle,
    title: "Prohibited Uses",
    description: "Activities that are not allowed on our platform"
  },
  {
    icon: Scale,
    title: "Legal Framework",
    description: "Dispute resolution and governing law"
  }
]

export const Terms = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Terms of{" "}
            <span className="gradient-text">Service</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Please read these terms carefully before using ADmyBRAND AI Suite.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: December 1, 2024
          </p>
        </div>

        {/* Key Points */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Key Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyPoints.map((point, index) => (
              <GlassCard 
                key={point.title}
                className="p-6 text-center hover:bg-glass/60 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <point.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{point.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {point.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Terms Content */}
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    By accessing and using ADmyBRAND AI Suite ("Service"), you accept and agree to be bound 
                    by the terms and provision of this agreement. If you do not agree to abide by the above, 
                    please do not use this service.
                  </p>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">2. Service Description</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    ADmyBRAND AI Suite is a comprehensive marketing automation platform that uses artificial 
                    intelligence to help businesses create, optimize, and manage marketing campaigns across 
                    multiple channels.
                  </p>
                  <p>
                    We reserve the right to modify, suspend, or discontinue any part of the service at any 
                    time with reasonable notice to users.
                  </p>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    To access certain features of the Service, you must register for an account. You agree to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Provide accurate, current, and complete information</li>
                    <li>Maintain the security of your password and account</li>
                    <li>Accept responsibility for all activities under your account</li>
                    <li>Notify us immediately of unauthorized use</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">4. Acceptable Use</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    You agree not to use the Service to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe on intellectual property rights</li>
                    <li>Transmit harmful, offensive, or illegal content</li>
                    <li>Interfere with or disrupt the service</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">5. Intellectual Property</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    The Service and its original content, features, and functionality are owned by ADmyBRAND 
                    and are protected by international copyright, trademark, patent, trade secret, and other 
                    intellectual property laws.
                  </p>
                  <p>
                    Content you create using our AI tools remains your property, subject to our license to 
                    provide the Service.
                  </p>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">6. Payment Terms</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Paid plans are billed in advance on a monthly or annual basis. You agree to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Pay all fees when due</li>
                    <li>Provide accurate billing information</li>
                    <li>Accept responsibility for all charges on your account</li>
                    <li>Notify us of any billing disputes within 30 days</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    To the maximum extent permitted by law, ADmyBRAND shall not be liable for any indirect, 
                    incidental, special, consequential, or punitive damages resulting from your use of the Service.
                  </p>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">8. Governing Law</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    These Terms shall be governed by and construed in accordance with the laws of the State 
                    of California, without regard to its conflict of law principles.
                  </p>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="glass-panel p-4 rounded-lg">
                    <p><strong>Email:</strong> legal@admybrand.ai</p>
                    <p><strong>Address:</strong> 123 AI Innovation St, Tech City, TC 12345</p>
                    <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                  </div>
                </div>
              </section>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}