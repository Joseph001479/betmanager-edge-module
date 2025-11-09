import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background p-4">
      <div className="text-center space-y-8 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative mx-auto w-32 h-32 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full opacity-20"
            />
            <div className="absolute inset-4 bg-surface rounded-full flex items-center justify-center">
              <ApperIcon name="AlertCircle" className="h-12 w-12 text-primary" />
            </div>
          </div>
          
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-6xl font-black text-white mb-4"
          >
            404
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-white">Page Not Found</h2>
          <p className="text-gray-400 leading-relaxed">
            Looks like this page went off the betting board. The page you're looking for 
            doesn't exist or has been moved to a different location.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link to="/dashboard">
                <ApperIcon name="Home" className="h-4 w-4 mr-2" />
                Go to Dashboard
              </Link>
            </Button>
            <Button variant="outline" onClick={() => window.history.back()}>
              <ApperIcon name="ArrowLeft" className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </div>
          
          <div className="text-sm text-gray-500">
            Or try searching for what you need in the navigation menu
          </div>
        </motion.div>

        {/* Helpful Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-8 border-t border-gray-700"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <Link 
              to="/dashboard" 
              className="flex items-center text-gray-400 hover:text-primary transition-colors"
            >
              <ApperIcon name="BarChart3" className="h-4 w-4 mr-2" />
              Dashboard
            </Link>
            <Link 
              to="/bets" 
              className="flex items-center text-gray-400 hover:text-primary transition-colors"
            >
              <ApperIcon name="Target" className="h-4 w-4 mr-2" />
              My Bets
            </Link>
            <Link 
              to="/reports" 
              className="flex items-center text-gray-400 hover:text-primary transition-colors"
            >
              <ApperIcon name="TrendingUp" className="h-4 w-4 mr-2" />
              Reports
            </Link>
            <Link 
              to="/account" 
              className="flex items-center text-gray-400 hover:text-primary transition-colors"
            >
              <ApperIcon name="User" className="h-4 w-4 mr-2" />
              Account
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default NotFound