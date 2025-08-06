import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { GlassCard } from "./glass-card"

export interface PricingCardProps {
  name: string
  price: string
  description: string
  features: string[]
  popular?: boolean
  buttonText?: string
  onSelect?: () => void
  className?: string
}

const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(
  ({ 
    name, 
    price, 
    description, 
    features, 
    popular = false, 
    buttonText = "Get Started",
    onSelect,
    className,
    ...props 
  }, ref) => {
    return (
      <GlassCard
        ref={ref}
        variant={popular ? "floating" : "default"}
        className={cn(
          "relative p-8 flex flex-col",
          popular && "border-primary/40 scale-105",
          className
        )}
        {...props}
      >
        {popular && (
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <span className="bg-gradient-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
              Most Popular
            </span>
          </div>
        )}
        
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-2">{name}</h3>
          <div className="text-4xl font-bold mb-2">
            <span className="gradient-text">{price}</span>
          </div>
          <p className="text-muted-foreground">{description}</p>
        </div>
        
        <ul className="space-y-4 mb-8 flex-1">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        
        <Button
          variant={popular ? "hero" : "outline"}
          size="lg"
          onClick={onSelect}
          className="w-full"
        >
          {buttonText}
        </Button>
      </GlassCard>
    )
  }
)
PricingCard.displayName = "PricingCard"

export { PricingCard }