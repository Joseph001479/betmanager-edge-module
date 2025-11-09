import { forwardRef } from "react"
import { cn } from "@/utils/cn"
import { motion } from "framer-motion"

const Card = forwardRef(({ 
  className, 
  children, 
  hover = false,
  gradient = false,
  ...props 
}, ref) => {
  const baseClasses = "bg-surface rounded-xl border border-gray-700 shadow-lg"
  const hoverClasses = hover ? "transition-all duration-200 hover:shadow-xl hover:-translate-y-1 hover:shadow-primary/20" : ""
  const gradientClasses = gradient ? "bg-gradient-to-br from-surface to-secondary border-primary/20" : ""
  
  return (
    <motion.div
      ref={ref}
      whileHover={hover ? { y: -4, boxShadow: "0 8px 24px rgba(212, 175, 55, 0.2)" } : {}}
      className={cn(
        baseClasses,
        hoverClasses,
        gradientClasses,
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
})

Card.displayName = "Card"

export default Card