import { motion } from "framer-motion"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"

const Error = ({ 
  title = "Something went wrong", 
  message = "We encountered an error while loading your data.", 
  onRetry,
  type = "general" 
}) => {
  const getIcon = () => {
    switch (type) {
      case "network": return "WifiOff"
      case "data": return "Database"
      case "permission": return "Shield"
      default: return "AlertCircle"
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-[400px] flex items-center justify-center p-8"
    >
      <div className="text-center space-y-6 max-w-md">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
          className="mx-auto w-16 h-16 bg-gradient-to-br from-error to-red-600 rounded-full flex items-center justify-center"
        >
          <ApperIcon name={getIcon()} className="h-8 w-8 text-white" />
        </motion.div>
        
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-gray-400 leading-relaxed">{message}</p>
        </div>
        
        {onRetry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button onClick={onRetry} className="inline-flex items-center space-x-2">
              <ApperIcon name="RefreshCw" className="h-4 w-4" />
              <span>Try Again</span>
            </Button>
          </motion.div>
        )}
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xs text-gray-500"
        >
          If this problem persists, please contact support.
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Error