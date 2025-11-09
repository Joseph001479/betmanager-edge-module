import { motion } from "framer-motion"
import Card from "@/components/atoms/Card"
import ApperIcon from "@/components/ApperIcon"
import { cn } from "@/utils/cn"

const MetricCard = ({ 
  title, 
  value, 
  icon, 
  trend, 
  trendValue, 
  color = "default",
  loading = false,
  className 
}) => {
  const colors = {
    default: "text-white",
    success: "text-success",
    error: "text-error", 
    warning: "text-warning",
    primary: "text-primary"
  }

  const trendColors = {
    up: "text-success",
    down: "text-error",
    neutral: "text-gray-400"
  }

  if (loading) {
    return (
      <Card className={cn("p-6 animate-pulse", className)}>
        <div className="flex items-center justify-between mb-4">
          <div className="h-8 w-8 bg-gray-700 rounded-lg" />
          <div className="h-4 w-4 bg-gray-700 rounded" />
        </div>
        <div className="h-8 w-24 bg-gray-700 rounded mb-2" />
        <div className="h-4 w-16 bg-gray-700 rounded" />
      </Card>
    )
  }

  return (
    <Card hover className={cn("p-6", className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-gray-800 rounded-lg">
          <ApperIcon name={icon} className="h-6 w-6 text-primary" />
        </div>
        {trend && (
          <div className={cn("flex items-center text-sm", trendColors[trend])}>
            <ApperIcon 
              name={trend === "up" ? "TrendingUp" : trend === "down" ? "TrendingDown" : "Minus"} 
              className="h-4 w-4 mr-1" 
            />
            {trendValue}
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn("text-2xl font-bold", colors[color])}
        >
          {value}
        </motion.div>
        <p className="text-sm text-gray-400">{title}</p>
      </div>
    </Card>
  )
}

export default MetricCard