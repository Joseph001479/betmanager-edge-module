import { motion } from "framer-motion"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"

const Empty = ({ 
  title = "No data found", 
  message = "Get started by adding your first item.", 
  actionText = "Add Item",
  onAction,
  icon = "Inbox",
  illustration
}) => {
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
          className="mx-auto"
        >
          {illustration ? (
            <div className="w-24 h-24 mx-auto mb-4">
              {illustration}
            </div>
          ) : (
            <div className="w-16 h-16 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center mx-auto">
              <ApperIcon name={icon} className="h-8 w-8 text-gray-300" />
            </div>
          )}
        </motion.div>
        
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-gray-400 leading-relaxed">{message}</p>
        </div>
        
        {onAction && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button onClick={onAction} className="inline-flex items-center space-x-2">
              <ApperIcon name="Plus" className="h-4 w-4" />
              <span>{actionText}</span>
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default Empty