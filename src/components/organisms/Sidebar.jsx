import { useState } from "react"
import { useSelector } from "react-redux"
import { NavLink, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/utils/cn"
import ApperIcon from "@/components/ApperIcon"
import Badge from "@/components/atoms/Badge"
import Button from "@/components/atoms/Button"

const Sidebar = ({ isOpen, onClose }) => {
const { user } = useSelector(state => state.user)
  const [userRole, setUserRole] = useState(user?.role || "user")
  const [userPlan, setUserPlan] = useState(user?.accounts?.[0]?.subscriptionType || "free")
  const location = useLocation()

  const mainNavItems = [
    { path: "/dashboard", label: "Dashboard", icon: "BarChart3" },
    { path: "/bets", label: "My Bets", icon: "Target" },
    { path: "/reports", label: "Reports", icon: "TrendingUp" },
    { path: "/pro", label: "PRO Features", icon: "Crown", isPro: true },
  ]

  const adminNavItems = [
    { path: "/admin", label: "Admin Panel", icon: "Settings" },
  ]

  const accountNavItems = [
    { path: "/account", label: "Account", icon: "User" },
  ]

  // Desktop sidebar - always visible on lg+ screens
  const DesktopSidebar = () => (
    <div className="hidden lg:block w-64 bg-secondary border-r border-gray-700 min-h-screen">
      <div className="p-6">
        <div className="space-y-8">
          <nav className="space-y-2">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
              Main Menu
            </div>
            {mainNavItems.map((item) => (
              <NavItem key={item.path} item={item} userPlan={userPlan} />
            ))}
          </nav>

          {userRole === "admin" && (
            <nav className="space-y-2">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Administration
              </div>
              {adminNavItems.map((item) => (
                <NavItem key={item.path} item={item} userPlan={userPlan} />
              ))}
            </nav>
          )}

          <nav className="space-y-2">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
              Account
            </div>
            {accountNavItems.map((item) => (
              <NavItem key={item.path} item={item} userPlan={userPlan} />
            ))}
          </nav>

          {userPlan === "free" && (
            <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-4">
              <div className="text-sm font-medium text-white mb-2">
                Upgrade to PRO
              </div>
              <p className="text-xs text-gray-300 mb-3">
                Unlock advanced reports, projections, and export features.
              </p>
              <Button size="sm" className="w-full">
                <ApperIcon name="Crown" className="h-4 w-4 mr-2" />
                Go PRO
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  // Mobile sidebar - overlay that slides in
  const MobileSidebar = () => (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
          
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="fixed left-0 top-0 h-full w-64 bg-secondary border-r border-gray-700 z-50 lg:hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-gradient-to-br from-primary to-accent rounded-lg">
                    <ApperIcon name="Target" className="h-5 w-5 text-black" />
                  </div>
                  <span className="text-lg font-bold text-white">BetManager Pro</span>
                </div>
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <ApperIcon name="X" className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-8">
                <nav className="space-y-2">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Main Menu
                  </div>
                  {mainNavItems.map((item) => (
                    <NavItem key={item.path} item={item} userPlan={userPlan} onClick={onClose} />
                  ))}
                </nav>

                {userRole === "admin" && (
                  <nav className="space-y-2">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                      Administration
                    </div>
                    {adminNavItems.map((item) => (
                      <NavItem key={item.path} item={item} userPlan={userPlan} onClick={onClose} />
                    ))}
                  </nav>
                )}

                <nav className="space-y-2">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Account
                  </div>
                  {accountNavItems.map((item) => (
                    <NavItem key={item.path} item={item} userPlan={userPlan} onClick={onClose} />
                  ))}
                </nav>

                {userPlan === "free" && (
                  <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-4">
                    <div className="text-sm font-medium text-white mb-2">
                      Upgrade to PRO
                    </div>
                    <p className="text-xs text-gray-300 mb-3">
                      Unlock advanced reports, projections, and export features.
                    </p>
                    <Button size="sm" className="w-full">
                      <ApperIcon name="Crown" className="h-4 w-4 mr-2" />
                      Go PRO
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <DesktopSidebar />
      <MobileSidebar />
    </>
  )
}

const NavItem = ({ item, userPlan, onClick }) => {
  const isLocked = item.isPro && userPlan !== "pro"

  return (
    <NavLink
      to={item.path}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          "flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 group",
          isActive
            ? "bg-primary text-black font-medium"
            : "text-gray-300 hover:bg-gray-700 hover:text-white",
          isLocked && "opacity-60 cursor-not-allowed"
        )
      }
    >
      <ApperIcon name={item.icon} className="h-5 w-5" />
      <span className="flex-1">{item.label}</span>
      {item.isPro && (
        <Badge variant={userPlan === "pro" ? "success" : "warning"} className="text-xs">
          {userPlan === "pro" ? "PRO" : "LOCKED"}
        </Badge>
      )}
      {isLocked && <ApperIcon name="Lock" className="h-4 w-4" />}
    </NavLink>
  )
}

export default Sidebar