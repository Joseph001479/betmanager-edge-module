import { useState } from "react"
import { useSelector } from "react-redux"
import { useAuth } from "@/layouts/Root"
import { motion } from "framer-motion"
import { useLocation, Link } from "react-router-dom"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Badge from "@/components/atoms/Badge"
import Modal from "@/components/molecules/Modal"
import AuthModal from "@/components/organisms/AuthModal"

const Header = ({ onToggleSidebar, isSidebarOpen }) => {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState("signin")
const { user, isAuthenticated } = useSelector(state => state.user)
  const { logout } = useAuth()
  const [userPlan, setUserPlan] = useState(user?.accounts?.[0]?.subscriptionType || "free")
  const location = useLocation()

  const isLandingPage = location.pathname === "/"

const handleAuthSuccess = () => {
    setShowAuthModal(false)
  }

const handleSignOut = async () => {
    await logout()
  }

  const openAuth = (mode) => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  if (isLandingPage) {
    return (
      <>
        <motion.header 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-gray-800"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link to="/" className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg">
                  <ApperIcon name="Target" className="h-6 w-6 text-black" />
                </div>
                <span className="text-xl font-bold text-white">BetManager Pro</span>
              </Link>

              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openAuth("signin")}
                >
                  Sign In
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => openAuth("signup")}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </motion.header>

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          mode={authMode}
          onSuccess={handleAuthSuccess}
          onModeChange={setAuthMode}
        />
      </>
    )
  }

  return (
    <header className="h-16 bg-secondary border-b border-gray-700 flex items-center justify-between px-6 lg:px-8">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleSidebar}
          className="lg:hidden"
        >
          <ApperIcon name="Menu" className="h-5 w-5" />
        </Button>
        
        <Link to="/dashboard" className="flex items-center space-x-3">
          <div className="p-1.5 bg-gradient-to-br from-primary to-accent rounded-lg">
            <ApperIcon name="Target" className="h-5 w-5 text-black" />
          </div>
          <span className="text-lg font-bold text-white hidden sm:block">BetManager Pro</span>
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <Badge variant={userPlan === "pro" ? "pro" : "default"}>
          {userPlan === "pro" ? "PRO" : "FREE"}
        </Badge>
        
        <Button
          variant="ghost"
          size="sm"
          className="relative"
        >
          <ApperIcon name="Bell" className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-error rounded-full"></span>
        </Button>

{isAuthenticated ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
          >
            <ApperIcon name="LogOut" className="h-5 w-5" />
            Logout
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAuthModal(true)}
          >
            <ApperIcon name="User" className="h-5 w-5" />
            Login
          </Button>
        )}
      </div>
    </header>
  )
}

export default Header