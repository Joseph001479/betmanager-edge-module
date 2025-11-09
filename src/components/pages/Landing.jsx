import { useState } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Card from "@/components/atoms/Card"
import Badge from "@/components/atoms/Badge"
import AuthModal from "@/components/organisms/AuthModal"

const Landing = () => {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState("signup")
  const navigate = useNavigate()

  const handleAuthSuccess = () => {
    setShowAuthModal(false)
    toast.success("Welcome to BetManager Pro!")
    navigate("/dashboard")
  }

  const openAuth = (mode) => {
    setAuthMode(mode)
    setShowAuthModal(true)
  }

  const features = [
    {
      icon: "BarChart3",
      title: "Professional Dashboard",
      description: "Real-time profit/loss tracking with sophisticated analytics and ROI calculations."
    },
    {
      icon: "Target", 
      title: "Bet Management",
      description: "Comprehensive bet logging with automatic profit calculations and result tracking."
    },
    {
      icon: "TrendingUp",
      title: "Advanced Reports", 
      description: "Interactive charts and performance metrics to optimize your betting strategy."
    },
    {
      icon: "Shield",
      title: "Secure & Private",
      description: "Your betting data is completely private with enterprise-grade security."
    },
    {
      icon: "Crown",
      title: "PRO Features",
      description: "Advanced analytics, export capabilities, and professional insights."
    },
    {
      icon: "Zap",
      title: "Real-time Updates",
      description: "Instant profit calculations and live performance tracking."
    }
  ]

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started with bet tracking",
      features: [
        "Basic bet logging",
        "Simple profit/loss dashboard", 
        "Up to 50 bets per month",
        "Basic charts and reports",
        "Mobile responsive"
      ],
      cta: "Get Started Free",
      popular: false
    },
    {
      name: "PRO",
      price: "$29.99",
      period: "per month",
      description: "Advanced features for serious bettors",
      features: [
        "Unlimited bet logging",
        "Advanced analytics dashboard",
        "Detailed performance reports",
        "Export to PDF and Excel", 
        "Profit projections",
        "Bankroll management alerts",
        "Priority support"
      ],
      cta: "Start PRO Trial",
      popular: true
    }
  ]

  const testimonials = [
    {
      name: "Michael Chen",
      role: "Professional Bettor",
      avatar: "👨‍💼",
      quote: "BetManager Pro transformed how I track my betting performance. The automated calculations and detailed reports are game-changers."
    },
    {
      name: "Sarah Williams", 
      role: "Sports Analyst",
      avatar: "👩‍💻",
      quote: "The PRO features helped me identify profitable patterns in my betting strategy. ROI improved by 35% in just 3 months."
    },
    {
      name: "David Rodriguez",
      role: "Betting Enthusiast", 
      avatar: "🎯",
      quote: "Finally, a professional tool that makes bet tracking simple yet comprehensive. The mobile app is fantastic too."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Header spacing */}
      <div className="h-16" />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="primary" className="mb-4 text-sm px-4 py-2">
                Professional Betting Management Platform
              </Badge>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
                Manage Your Bets Like a{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Professional
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Transform your betting strategy with automated profit tracking, 
                intelligent analytics, and data-driven insights. Join thousands of 
                serious bettors maximizing their ROI.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="xl"
                onClick={() => openAuth("signup")}
                className="px-12 py-4 text-lg"
              >
                <ApperIcon name="Crown" className="h-6 w-6 mr-2" />
                Start Free Today
              </Button>
              <Button
                variant="outline"
                size="xl"
                onClick={() => openAuth("signin")}
                className="px-12 py-4 text-lg"
              >
                <ApperIcon name="LogIn" className="h-6 w-6 mr-2" />
                Sign In
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center justify-center space-x-8 text-sm text-gray-400"
            >
              <div className="flex items-center">
                <ApperIcon name="Users" className="h-5 w-5 mr-2 text-primary" />
                10,000+ Users
              </div>
              <div className="flex items-center">
                <ApperIcon name="Star" className="h-5 w-5 mr-2 text-primary" />
                4.9/5 Rating
              </div>
              <div className="flex items-center">
                <ApperIcon name="Shield" className="h-5 w-5 mr-2 text-primary" />
                Bank-Grade Security
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything You Need to Bet Smarter
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Professional-grade tools designed for serious bettors who want to maximize their profits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="p-8 h-full">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-lg">
                      <ApperIcon name={feature.icon} className="h-6 w-6 text-black" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Start free and upgrade to PRO when you're ready for advanced features
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card 
                  className={`p-8 relative ${plan.popular ? "border-primary ring-2 ring-primary/20" : ""}`}
                  gradient={plan.popular}
                >
                  {plan.popular && (
                    <Badge variant="pro" className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      Most Popular
                    </Badge>
                  )}
                  
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-black text-primary">{plan.price}</span>
                      <span className="text-gray-400 ml-2">/{plan.period}</span>
                    </div>
                    <p className="text-gray-400">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <ApperIcon name="Check" className="h-5 w-5 text-success mr-3 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.popular ? "primary" : "outline"}
                    size="lg"
                    className="w-full"
                    onClick={() => openAuth("signup")}
                  >
                    {plan.cta}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Trusted by Professional Bettors
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              See how BetManager Pro is helping serious bettors maximize their profits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-3xl mr-4">{testimonial.avatar}</div>
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-sm text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                  <blockquote className="text-gray-300 italic leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Betting Strategy?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of professional bettors who trust BetManager Pro 
              to track, analyze, and optimize their betting performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="xl"
                onClick={() => openAuth("signup")}
                className="px-12 py-4 text-lg"
              >
                <ApperIcon name="Rocket" className="h-6 w-6 mr-2" />
                Start Free Account
              </Button>
              <Button
                variant="outline"
                size="xl" 
                onClick={() => openAuth("signin")}
                className="px-12 py-4 text-lg"
              >
                <ApperIcon name="LogIn" className="h-6 w-6 mr-2" />
                Already a Member?
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg">
                <ApperIcon name="Target" className="h-6 w-6 text-black" />
              </div>
              <span className="text-xl font-bold text-white">BetManager Pro</span>
            </div>
            <p className="text-gray-400 mb-4">
              Professional sports betting management platform
            </p>
            <div className="flex items-center justify-center space-x-6 text-gray-400">
              <span>&copy; 2024 BetManager Pro. All rights reserved.</span>
              <span>•</span>
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        onSuccess={handleAuthSuccess}
        onModeChange={setAuthMode}
      />
    </div>
  )
}

export default Landing