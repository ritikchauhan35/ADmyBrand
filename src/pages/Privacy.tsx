import { Shield, Eye, Lock, Database } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"

const privacyPrinciples = [
  {
    icon: Shield,
    title: "Data Protection",
    description: "We implement industry-leading security measures to protect your data."
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "We're clear about what data we collect and how we use it."
  },
  {
    icon: Lock,
    title: "Control",
    description: "You have full control over your data and privacy settings."
  },
  {
    icon: Database,
    title: "Minimal Data",
    description: "We only collect data that's necessary to provide our services."
  }
]

export const Privacy = () => {
  return (
    <div className="min-h-screen pt-20 pb-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Privacy{" "}
            <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your privacy is fundamental to our mission. Learn how we protect and handle your data.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: December 1, 2024
          </p>
        </div>

        {/* Privacy Principles */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Privacy Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {privacyPrinciples.map((principle, index) => (
              <GlassCard 
                key={principle.title}
                className="p-6 text-center hover:bg-glass/60 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <principle.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{principle.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {principle.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Privacy Policy Content */}
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We collect information you provide directly to us, such as when you create an account, 
                    use our services, or contact us for support. This may include:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Account information (name, email address, company details)</li>
                    <li>Campaign data and marketing materials you upload</li>
                    <li>Usage data and analytics</li>
                    <li>Communication records when you contact support</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Provide, maintain, and improve our services</li>
                    <li>Process transactions and manage your account</li>
                    <li>Send you technical notices and support messages</li>
                    <li>Analyze usage patterns to enhance user experience</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Information Sharing</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We do not sell, trade, or otherwise transfer your personal information to third parties. 
                    We may share information only in these limited circumstances:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>With your explicit consent</li>
                    <li>To comply with legal obligations</li>
                    <li>To protect our rights and prevent fraud</li>
                    <li>With service providers who assist in our operations (under strict agreements)</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Data Security</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We implement robust security measures to protect your data, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>End-to-end encryption for data transmission</li>
                    <li>Regular security audits and penetration testing</li>
                    <li>Multi-factor authentication</li>
                    <li>SOC 2 Type II compliance</li>
                    <li>GDPR and CCPA compliance</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>You have the right to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Access and review your personal data</li>
                    <li>Correct inaccurate information</li>
                    <li>Delete your account and associated data</li>
                    <li>Export your data in a portable format</li>
                    <li>Opt-out of marketing communications</li>
                  </ul>
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    If you have any questions about this Privacy Policy or our privacy practices, 
                    please contact us at:
                  </p>
                  <div className="glass-panel p-4 rounded-lg">
                    <p><strong>Email:</strong> privacy@admybrand.ai</p>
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