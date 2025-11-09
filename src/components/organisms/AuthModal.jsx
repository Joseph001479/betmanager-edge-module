import { useState } from "react"
import { motion } from "framer-motion"
import { toast } from "react-toastify"
import Modal from "@/components/molecules/Modal"
import Button from "@/components/atoms/Button"
import FormField from "@/components/molecules/FormField"
import ApperIcon from "@/components/ApperIcon"
import { cn } from "@/utils/cn"

const AuthModal = ({ isOpen, onClose, mode, onSuccess, onModeChange }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: ""
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
    }

    if (!formData.password) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    if (mode === "signup") {
      if (!formData.name) {
        newErrors.name = "Name is required"
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match"
      }
    }

    if (mode === "recovery" && !formData.email) {
      newErrors.email = "Email is required for password recovery"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      if (mode === "recovery") {
        toast.success("Password recovery email sent!")
        onModeChange("signin")
      } else {
        toast.success(mode === "signin" ? "Welcome back!" : "Account created successfully!")
        onSuccess()
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleAuth = async () => {
    setIsLoading(true)
    try {
      // Simulate Google OAuth
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success("Signed in with Google!")
      onSuccess()
    } catch (error) {
      toast.error("Google authentication failed")
    } finally {
      setIsLoading(false)
    }
  }

  const getTitle = () => {
    switch (mode) {
      case "signin": return "Sign In to BetManager Pro"
      case "signup": return "Create Your Account"
      case "recovery": return "Password Recovery"
      default: return "Authentication"
    }
  }

  const getSubtitle = () => {
    switch (mode) {
      case "signin": return "Welcome back! Please sign in to continue."
      case "signup": return "Start managing your bets professionally."
      case "recovery": return "Enter your email to receive recovery instructions."
      default: return ""
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      className="bg-gradient-to-br from-secondary to-surface"
    >
      <div className="text-center mb-6">
        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4">
          <ApperIcon name="Target" className="h-8 w-8 text-black" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">{getTitle()}</h2>
        <p className="text-gray-400">{getSubtitle()}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {mode === "signup" && (
          <FormField
            label="Full Name"
            value={formData.name}
            onChange={(value) => handleInputChange("name", value)}
            error={errors.name}
            placeholder="Enter your full name"
          />
        )}

        <FormField
          type="email"
          label="Email Address"
          value={formData.email}
          onChange={(value) => handleInputChange("email", value)}
          error={errors.email}
          placeholder="Enter your email"
        />

        {mode !== "recovery" && (
          <FormField
            type="password"
            label="Password"
            value={formData.password}
            onChange={(value) => handleInputChange("password", value)}
            error={errors.password}
            placeholder="Enter your password"
          />
        )}

        {mode === "signup" && (
          <FormField
            type="password"
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={(value) => handleInputChange("confirmPassword", value)}
            error={errors.confirmPassword}
            placeholder="Confirm your password"
          />
        )}

        <Button
          type="submit"
          loading={isLoading}
          className="w-full"
          size="lg"
        >
          {mode === "signin" && "Sign In"}
          {mode === "signup" && "Create Account"}
          {mode === "recovery" && "Send Recovery Email"}
        </Button>

        {mode !== "recovery" && (
          <>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-surface text-gray-400">Or continue with</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleAuth}
              loading={isLoading}
              className="w-full"
              size="lg"
            >
              <ApperIcon name="Chrome" className="h-5 w-5 mr-2" />
              Google
            </Button>
          </>
        )}
      </form>

      <div className="mt-6 text-center space-y-2">
        {mode === "signin" && (
          <>
            <button
              type="button"
              onClick={() => onModeChange("recovery")}
              className="text-primary hover:text-accent text-sm transition-colors"
            >
              Forgot your password?
            </button>
            <div className="text-sm text-gray-400">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => onModeChange("signup")}
                className="text-primary hover:text-accent transition-colors"
              >
                Sign up
              </button>
            </div>
          </>
        )}

        {mode === "signup" && (
          <div className="text-sm text-gray-400">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => onModeChange("signin")}
              className="text-primary hover:text-accent transition-colors"
            >
              Sign in
            </button>
          </div>
        )}

        {mode === "recovery" && (
          <div className="text-sm text-gray-400">
            Remember your password?{" "}
            <button
              type="button"
              onClick={() => onModeChange("signin")}
              className="text-primary hover:text-accent transition-colors"
            >
              Back to sign in
            </button>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default AuthModal