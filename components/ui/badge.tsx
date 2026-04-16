import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-chocolate text-white hover:bg-chocolate/80",
        secondary: "border-transparent bg-caramel text-chocolate hover:bg-caramel/80",
        outline: "text-chocolate border-chocolate",
        // Platform variants
        gmail: "border-transparent bg-red-500 text-white",
        viber: "border-transparent bg-purple-600 text-white",
        whatsapp: "border-transparent bg-green-500 text-white",
        facebook: "border-transparent bg-blue-600 text-white",
        phone: "border-transparent bg-gray-500 text-white",
        // Status variants
        new: "border-transparent bg-blue-100 text-blue-800",
        "in-progress": "border-transparent bg-yellow-100 text-yellow-800",
        ready: "border-transparent bg-green-100 text-green-800",
        delivered: "border-transparent bg-gray-100 text-gray-800",
        // Customer type
        b2b: "border-transparent bg-purple-100 text-purple-800",
        b2c: "border-transparent bg-orange-100 text-orange-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }