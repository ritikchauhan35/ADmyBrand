import { useNavigate } from "react-router-dom"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    question: "How does the AI ad generation work?",
    answer: "Our AI uses advanced machine learning algorithms trained on millions of high-performing ads. It analyzes your brand voice, target audience, and campaign objectives to generate compelling, on-brand advertisements that resonate with your customers. The AI continuously learns from performance data to improve future outputs."
  },
  {
    question: "Can I integrate with my existing marketing tools?",
    answer: "Yes! ADmyBRAND AI Suite integrates with over 100 popular marketing platforms including Google Ads, Facebook Ads Manager, HubSpot, Salesforce, Mailchimp, and many more. Our robust API also allows for custom integrations with your proprietary systems."
  },
  {
    question: "What kind of support do you provide?",
    answer: "We offer comprehensive support including email support for all plans, live chat for Pro and Enterprise users, and dedicated account managers for Enterprise customers. We also provide extensive documentation, video tutorials, and regular webinars to help you maximize your results."
  },
  {
    question: "How accurate are the AI predictions and recommendations?",
    answer: "Our AI predictions achieve an average accuracy rate of 95% for campaign performance forecasting. The system is continuously learning and improving, with accuracy rates increasing over time as it processes more data from your specific campaigns and industry."
  },
  {
    question: "Is my data secure and private?",
    answer: "Absolutely. We employ enterprise-grade security measures including end-to-end encryption, SOC 2 Type II compliance, and GDPR compliance. Your data is never shared with third parties, and you maintain complete ownership and control over your marketing data and generated content."
  },
  {
    question: "Can I cancel or change my plan at any time?",
    answer: "Yes, you can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at the next billing cycle, and we offer a 30-day money-back guarantee for all paid plans. There are no long-term contracts or cancellation fees."
  },
  {
    question: "Do you offer training for my team?",
    answer: "Yes! All plans include access to our comprehensive learning center with video tutorials and guides. Pro plans include group training sessions, and Enterprise customers receive personalized onboarding and ongoing training with dedicated specialists."
  }
]

export const FAQSection = () => {
  const navigate = useNavigate()

  return (
    <section className="py-24">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get answers to common questions about our AI-powered marketing platform 
            and how it can transform your campaigns.
          </p>
        </div>
        
        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <AccordionTrigger className="text-left text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        
        {/* Still have questions CTA */}
        <div className="text-center mt-16 glass-card p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">
            Our support team is here to help you get the most out of ADmyBRAND AI Suite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="glass"
              onClick={() => navigate('/contact')}
              className="transition-all duration-300"
            >
              Contact Support
            </Button>
            <Button 
              variant="glass"
              onClick={() => navigate('/schedule-demo')}
              className="transition-all duration-300"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}