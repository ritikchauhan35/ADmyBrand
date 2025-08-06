import { useState } from "react"
import { Check } from "lucide-react"
import { PricingCard } from "@/components/ui/pricing-card"
import { ToggleSwitch } from "@/components/ui/toggle-switch"

const pricingPlans = {
  monthly: [
    {
      name: "Basic",
      price: "$29/mo",
      description: "Perfect for small businesses and startups",
      features: [
        "500 AI-generated ads per month",
        "Basic analytics dashboard",
        "Email support",
        "2 campaign integrations",
        "Standard A/B testing"
      ]
    },
    {
      name: "Pro",
      price: "$99/mo",
      description: "Ideal for growing marketing teams",
      features: [
        "5,000 AI-generated ads per month",
        "Advanced analytics & insights",
        "Priority support & live chat",
        "Unlimited campaign integrations",
        "Advanced A/B testing",
        "Custom audience targeting",
        "Performance optimization recommendations"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with complex needs",
      features: [
        "Unlimited AI-generated content",
        "White-label solutions",
        "Dedicated account manager",
        "Custom integrations & API access",
        "Advanced security & compliance",
        "Custom machine learning models",
        "24/7 phone support",
        "Training & onboarding"
      ]
    }
  ],
  annually: [
    {
      name: "Basic",
      price: "$24/mo",
      description: "Perfect for small businesses and startups",
      features: [
        "500 AI-generated ads per month",
        "Basic analytics dashboard",
        "Email support",
        "2 campaign integrations",
        "Standard A/B testing"
      ]
    },
    {
      name: "Pro",
      price: "$79/mo",
      description: "Ideal for growing marketing teams",
      features: [
        "5,000 AI-generated ads per month",
        "Advanced analytics & insights",
        "Priority support & live chat",
        "Unlimited campaign integrations",
        "Advanced A/B testing",
        "Custom audience targeting",
        "Performance optimization recommendations"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with complex needs",
      features: [
        "Unlimited AI-generated content",
        "White-label solutions",
        "Dedicated account manager",
        "Custom integrations & API access",
        "Advanced security & compliance",
        "Custom machine learning models",
        "24/7 phone support",
        "Training & onboarding"
      ]
    }
  ]
}

export const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false)
  const currentPlans = isAnnual ? pricingPlans.annually : pricingPlans.monthly

  return (
    <section className="py-24">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your{" "}
            <span className="gradient-text">Perfect Plan</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Start with our free trial and scale as your business grows. 
            No setup fees, no hidden costs.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex justify-center mb-12">
            <ToggleSwitch
              checked={isAnnual}
              onCheckedChange={setIsAnnual}
              labels={["Monthly", "Annual"]}
            />
            {isAnnual && (
              <div className="ml-4 glass-panel px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-primary">Save 20%</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {currentPlans.map((plan, index) => (
            <div 
              key={plan.name}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PricingCard
                name={plan.name}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                popular={plan.popular}
                buttonText={plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                onSelect={() => console.log(`Selected ${plan.name} plan`)}
              />
            </div>
          ))}
        </div>
        
        {/* Trust Signals */}
        <div className="text-center mt-16">
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-primary" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-primary" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-primary" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-primary" />
              <span>30-day money-back guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}