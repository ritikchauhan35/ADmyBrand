import * as React from "react"
import { cn } from "@/lib/utils"

export interface ToggleSwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  labels: [string, string]
  className?: string
}

const ToggleSwitch = React.forwardRef<HTMLButtonElement, ToggleSwitchProps>(
  ({ checked, onCheckedChange, labels, className }, ref) => {
    return (
      <div className={cn("inline-flex items-center space-x-3", className)}>
        <span className={cn(
          "text-sm font-medium transition-colors",
          !checked ? "text-foreground" : "text-muted-foreground"
        )}>
          {labels[0]}
        </span>
        
        <button
          ref={ref}
          role="switch"
          aria-checked={checked}
          onClick={() => onCheckedChange(!checked)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            "glass-panel hover:bg-glass/80",
            checked ? "bg-primary" : "bg-muted"
          )}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 transform rounded-full bg-background transition-transform",
              checked ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
        
        <span className={cn(
          "text-sm font-medium transition-colors",
          checked ? "text-foreground" : "text-muted-foreground"
        )}>
          {labels[1]}
        </span>
      </div>
    )
  }
)
ToggleSwitch.displayName = "ToggleSwitch"

export { ToggleSwitch }