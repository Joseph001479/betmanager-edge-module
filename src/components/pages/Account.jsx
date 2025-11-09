import { useState } from "react"
import { useSelector } from "react-redux"
import { motion } from "framer-motion"
import { toast } from "react-toastify"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Card from "@/components/atoms/Card"
import Badge from "@/components/atoms/Badge"
import FormField from "@/components/molecules/FormField"
import Modal from "@/components/molecules/Modal"

const Account = () => {
const { user } = useSelector(state => state.user)
  const [userPlan] = useState(user?.accounts?.[0]?.subscriptionType || "free")
  const [theme, setTheme] = useState("dark")
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

const [profile, setProfile] = useState({
    displayName: user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.displayName || "User",
    email: user?.emailAddress || "user@example.com",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  })

  const [notifications, setNotifications] = useState({
    betAlerts: true,
    weeklyReports: true,
    promoEmails: false,
    bankrollAlerts: true
  })

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success("Profile updated successfully!")
    } catch (error) {
      toast.error("Failed to update profile")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    
    if (profile.newPassword !== profile.confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    if (profile.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters")
      return
    }

    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success("Password changed successfully!")
      setProfile({
        ...profile,
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      })
    } catch (error) {
      toast.error("Failed to change password")
    } finally {
      setIsLoading(false)
    }
  }

  const handleNotificationUpdate = async (key, value) => {
    setNotifications({...notifications, [key]: value})
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 200))
      toast.success("Notification preferences updated")
    } catch (error) {
      toast.error("Failed to update preferences")
    }
  }

  const handleUpgrade = () => {
    toast.info("Redirecting to upgrade page...")
  }

  const handleCancelSubscription = async () => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success("Subscription cancelled. You'll retain PRO access until the end of your billing period.")
      setShowCancelModal(false)
    } catch (error) {
      toast.error("Failed to cancel subscription")
    } finally {
      setIsLoading(false)
    }
  }

  const subscriptionFeatures = [
    "Unlimited bet tracking",
    "Advanced analytics dashboard", 
    "Export to PDF and Excel",
    "Bankroll management alerts",
    "Profit projections",
    "Priority support"
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Account Settings</h1>
        <p className="text-gray-400">Manage your profile, subscription, and preferences</p>
      </div>

      {/* Subscription Status */}
      <Card className={`p-6 ${userPlan === "pro" ? "bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30" : ""}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-lg">
              <ApperIcon name={userPlan === "pro" ? "Crown" : "User"} className="h-6 w-6 text-black" />
            </div>
            <div>
              <div className="flex items-center space-x-3">
                <h3 className="text-xl font-bold text-white">
                  {userPlan === "pro" ? "PRO Plan" : "Free Plan"}
                </h3>
                <Badge variant={userPlan === "pro" ? "pro" : "default"}>
                  {userPlan.toUpperCase()}
                </Badge>
              </div>
              <p className="text-gray-400">
                {userPlan === "pro" 
                  ? "You have access to all premium features"
                  : "Upgrade to unlock premium features and analytics"
                }
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {userPlan === "free" ? (
              <Button onClick={handleUpgrade} className="flex items-center">
                <ApperIcon name="Crown" className="h-4 w-4 mr-2" />
                Upgrade to PRO
              </Button>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="outline" onClick={() => setShowCancelModal(true)}>
                  Cancel Subscription
                </Button>
                <Button variant="ghost">
                  <ApperIcon name="CreditCard" className="h-4 w-4 mr-2" />
                  Manage Billing
                </Button>
              </div>
            )}
          </div>
        </div>

        {userPlan === "pro" && (
          <div className="mt-6 pt-6 border-t border-primary/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">$29.99</div>
                <div className="text-sm text-gray-400">Monthly</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success mb-1">Mar 15, 2024</div>
                <div className="text-sm text-gray-400">Next Billing</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-info mb-1">Active</div>
                <div className="text-sm text-gray-400">Status</div>
              </div>
            </div>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Profile Information</h3>
          
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <FormField
              label="Display Name"
              value={profile.displayName}
              onChange={(value) => setProfile({...profile, displayName: value})}
              placeholder="Your display name"
              required
            />
            
            <FormField
              type="email"
              label="Email Address"
              value={profile.email}
              onChange={(value) => setProfile({...profile, email: value})}
              placeholder="your@email.com"
              required
            />

            <Button type="submit" loading={isLoading} className="w-full">
              <ApperIcon name="Save" className="h-4 w-4 mr-2" />
              Update Profile
            </Button>
          </form>
        </Card>

        {/* Password Change */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Change Password</h3>
          
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <FormField
              type="password"
              label="Current Password"
              value={profile.currentPassword}
              onChange={(value) => setProfile({...profile, currentPassword: value})}
              placeholder="Enter current password"
              required
            />
            
            <FormField
              type="password"
              label="New Password"
              value={profile.newPassword}
              onChange={(value) => setProfile({...profile, newPassword: value})}
              placeholder="Enter new password"
              required
            />

            <FormField
              type="password"
              label="Confirm New Password"
              value={profile.confirmPassword}
              onChange={(value) => setProfile({...profile, confirmPassword: value})}
              placeholder="Confirm new password"
              required
            />

            <Button type="submit" loading={isLoading} className="w-full">
              <ApperIcon name="Lock" className="h-4 w-4 mr-2" />
              Change Password
            </Button>
          </form>
        </Card>
      </div>

      {/* Notification Preferences */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Notification Preferences</h3>
        
        <div className="space-y-4">
          {[
            {
              key: "betAlerts",
              title: "Bet Result Alerts",
              description: "Get notified when your bets are settled"
            },
            {
              key: "weeklyReports", 
              title: "Weekly Performance Reports",
              description: "Receive weekly summaries of your betting performance"
            },
            {
              key: "promoEmails",
              title: "Promotional Emails",
              description: "Receive updates about new features and promotions"
            },
            {
              key: "bankrollAlerts",
              title: "Bankroll Alerts", 
              description: "Get alerts about significant bankroll changes",
              isPro: true
            }
          ].map((setting) => (
            <div key={setting.key} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-white">{setting.title}</span>
                  {setting.isPro && (
                    <Badge variant="pro" className="text-xs">PRO</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-400 mt-1">{setting.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications[setting.key]}
                  onChange={(e) => handleNotificationUpdate(setting.key, e.target.checked)}
                  className="sr-only peer"
                  disabled={setting.isPro && userPlan === "free"}
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </Card>

      {/* Theme Settings */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Appearance</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-medium text-white">Theme</span>
              <p className="text-sm text-gray-400 mt-1">Choose your preferred color scheme</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={theme === "dark" ? "primary" : "outline"}
                size="sm"
                onClick={() => setTheme("dark")}
              >
                <ApperIcon name="Moon" className="h-4 w-4 mr-2" />
                Dark
              </Button>
              <Button
                variant={theme === "light" ? "primary" : "outline"}
                size="sm"
                onClick={() => setTheme("light")}
                disabled
              >
                <ApperIcon name="Sun" className="h-4 w-4 mr-2" />
                Light (Coming Soon)
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Account Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Account Actions</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
            <div>
              <span className="font-medium text-white">Export Data</span>
              <p className="text-sm text-gray-400 mt-1">Download all your betting data</p>
            </div>
            <Button variant="outline" size="sm">
              <ApperIcon name="Download" className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-error/10 rounded-lg border border-error/20">
            <div>
              <span className="font-medium text-error">Delete Account</span>
              <p className="text-sm text-gray-400 mt-1">Permanently delete your account and all data</p>
            </div>
            <Button variant="danger" size="sm">
              <ApperIcon name="Trash" className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>
      </Card>

      {/* Cancel Subscription Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        title="Cancel Subscription"
        size="md"
      >
        <div className="space-y-6">
          <div className="text-center">
            <ApperIcon name="AlertTriangle" className="h-12 w-12 text-warning mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Are you sure you want to cancel?
            </h3>
            <p className="text-gray-400">
              You'll lose access to these PRO features at the end of your billing period:
            </p>
          </div>

          <div className="bg-gray-800/50 rounded-lg p-4">
            <ul className="space-y-2">
              {subscriptionFeatures.map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-300">
                  <ApperIcon name="X" className="h-4 w-4 text-error mr-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <ApperIcon name="Gift" className="h-5 w-5 text-primary" />
              <span className="font-medium text-primary">Special Offer!</span>
            </div>
            <p className="text-sm text-gray-300">
              Get 50% off your next month if you stay subscribed. Use code STAY50 at checkout.
            </p>
          </div>

          <div className="flex space-x-4">
            <Button
              variant="outline"
              onClick={() => setShowCancelModal(false)}
              className="flex-1"
            >
              Keep PRO
            </Button>
            <Button
              variant="danger"
              onClick={handleCancelSubscription}
              loading={isLoading}
              className="flex-1"
            >
              Cancel Subscription
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Account