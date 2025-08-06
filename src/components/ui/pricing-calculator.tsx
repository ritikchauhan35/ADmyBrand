import * as React from "react"
import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"

interface AddonFeature {
  id: string
  name: string
  price: number
  description: string
}

const addonFeatures: AddonFeature[] = [
  { id: "advanced-analytics", name: "Advanced Analytics", price: 29, description: "Deep insights and custom reports" },
  { id: "white-label", name: "White Label", price: 99, description: "Remove branding and add your own" },
  { id: "api-access", name: "API Access", price: 49, description: "Full API integration capabilities" },
  { id: "priority-support", name: "Priority Support", price: 39, description: "24/7 dedicated support team" },
  { id: "custom-integrations", name: "Custom Integrations", price: 79, description: "Connect to any platform" }
]

export const PricingCalculator = () => {
  const [users, setUsers] = useState([50])
  const [campaigns, setCampaigns] = useState([10])
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  const [isAnnual, setIsAnnual] = useState(false)

  const basePrice = 29
  const userPrice = 2 // per user above 10
  const campaignPrice = 5 // per campaign above 5

  const calculatePrice = () => {
    let total = basePrice
    
    // User pricing (first 10 users free)
    if (users[0] > 10) {
      total += (users[0] - 10) * userPrice
    }
    
    // Campaign pricing (first 5 campaigns free)
    if (campaigns[0] > 5) {
      total += (campaigns[0] - 5) * campaignPrice
    }
    
    // Add addon features
    const addonTotal = selectedAddons.reduce((sum, addonId) => {
      const addon = addonFeatures.find(f => f.id === addonId)
      return sum + (addon?.price || 0)
    }, 0)
    
    total += addonTotal
    
    // Apply annual discount
    if (isAnnual) {
      total *= 0.8 // 20% discount
    }
    
    return total
  }

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) 
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    )
  }

  const monthlyTotal = calculatePrice()
  const annualTotal = monthlyTotal * 12

  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 glass-panel px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-primary">Calculator</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Calculate Your{" "}
            <span className="gradient-text">Perfect Price</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Customize your plan based on your exact needs. Pay only for what you use.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Calculator Controls */}
          <GlassCard className="p-8">
            <h3 className="text-2xl font-bold mb-8">Customize Your Plan</h3>
            
            {/* Users Slider */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <label className="text-lg font-medium">Team Members</label>
                <span className="text-2xl font-bold text-primary">{users[0]}</span>
              </div>
              <Slider
                value={users}
                onValueChange={setUsers}
                max={500}
                min={1}
                step={1}
                className="mb-2"
              />
              <p className="text-sm text-muted-foreground">First 10 users included</p>
            </div>

            {/* Campaigns Slider */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <label className="text-lg font-medium">Active Campaigns</label>
                <span className="text-2xl font-bold text-primary">{campaigns[0]}</span>
              </div>
              <Slider
                value={campaigns}
                onValueChange={setCampaigns}
                max={100}
                min={1}
                step={1}
                className="mb-2"
              />
              <p className="text-sm text-muted-foreground">First 5 campaigns included</p>
            </div>

            {/* Billing Toggle */}
            <div className="mb-8">
              <div className="flex items-center space-x-4">
                <span className={`text-lg ${!isAnnual ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
                  Monthly
                </span>
                <Checkbox
                  checked={isAnnual}
                  onCheckedChange={(checked) => setIsAnnual(checked === true)}
                  className="data-[state=checked]:bg-primary"
                />
                <span className={`text-lg ${isAnnual ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
                  Annual
                </span>
                {isAnnual && (
                  <span className="glass-panel px-2 py-1 rounded-full text-xs font-medium text-primary">
                    Save 20%
                  </span>
                )}
              </div>
            </div>

            {/* Addon Features */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Add-on Features</h4>
              <div className="space-y-4">
                {addonFeatures.map((addon) => (
                  <div key={addon.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border/50">
                    <Checkbox
                      checked={selectedAddons.includes(addon.id)}
                      onCheckedChange={() => handleAddonToggle(addon.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{addon.name}</p>
                          <p className="text-sm text-muted-foreground">{addon.description}</p>
                        </div>
                        <span className="text-sm font-semibold text-primary">+${addon.price}/mo</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Price Summary */}
          <GlassCard className="p-8 h-fit sticky top-8">
            <h3 className="text-2xl font-bold mb-8">Your Custom Plan</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex justify-between">
                <span>Base Plan</span>
                <span>${basePrice}/mo</span>
              </div>
              
              {users[0] > 10 && (
                <div className="flex justify-between">
                  <span>Additional Users ({users[0] - 10})</span>
                  <span>${(users[0] - 10) * userPrice}/mo</span>
                </div>
              )}
              
              {campaigns[0] > 5 && (
                <div className="flex justify-between">
                  <span>Additional Campaigns ({campaigns[0] - 5})</span>
                  <span>${(campaigns[0] - 5) * campaignPrice}/mo</span>
                </div>
              )}
              
              {selectedAddons.map((addonId) => {
                const addon = addonFeatures.find(f => f.id === addonId)
                if (!addon) return null
                return (
                  <div key={addonId} className="flex justify-between">
                    <span>{addon.name}</span>
                    <span>${addon.price}/mo</span>
                  </div>
                )
              })}
              
              <div className="border-t border-border pt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Monthly Total</span>
                  <span>${monthlyTotal}/mo</span>
                </div>
                {isAnnual && (
                  <div className="flex justify-between text-primary font-bold text-xl mt-2">
                    <span>Annual Total</span>
                    <span>${annualTotal}/year</span>
                  </div>
                )}
              </div>
            </div>
            
            <Button variant="hero" size="lg" className="w-full">
              Start Your Custom Plan
            </Button>
            
            <p className="text-center text-sm text-muted-foreground mt-4">
              14-day free trial • No credit card required
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}