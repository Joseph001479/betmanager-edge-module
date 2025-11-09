import { useState } from "react"
import { motion } from "framer-motion"
import Chart from "react-apexcharts"
import { toast } from "react-toastify"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Card from "@/components/atoms/Card"
import Badge from "@/components/atoms/Badge"
import MetricCard from "@/components/molecules/MetricCard"

const ProFeatures = () => {
  const [userPlan] = useState("free") // Mock user plan - change to "pro" to see PRO features
  const [isUpgrading, setIsUpgrading] = useState(false)

  const handleUpgrade = async () => {
    setIsUpgrading(true)
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success("Successfully upgraded to PRO! Welcome to premium features.")
    } catch (error) {
      toast.error("Upgrade failed. Please try again.")
    } finally {
      setIsUpgrading(false)
    }
  }

  const proFeatures = [
    {
      icon: "BarChart3",
      title: "Advanced Analytics Dashboard",
      description: "Deep dive into your betting performance with 20+ advanced metrics and insights",
      preview: "Multi-dimensional profit analysis, correlation patterns, and trend predictions"
    },
    {
      icon: "PieChart", 
      title: "Profit Breakdown Analysis",
      description: "Detailed profit/loss breakdown by sport, league, bookmaker, and bet type",
      preview: "Identify your most profitable betting categories and optimize your strategy"
    },
    {
      icon: "TrendingUp",
      title: "Performance Projections",
      description: "AI-powered projections and goal setting with realistic target achievement paths", 
      preview: "Monthly and yearly profit projections based on your historical performance"
    },
    {
      icon: "Bell",
      title: "Bankroll Management Alerts",
      description: "Automated alerts for streak tracking, loss limits, and bankroll protection",
      preview: "Get notified when you're on a winning streak or approaching loss limits"
    },
    {
      icon: "Download",
      title: "Export & Reporting",
      description: "Professional PDF reports and Excel exports for tax purposes and record keeping",
      preview: "Generate detailed reports for accountants, tax filing, and personal analysis"
    },
    {
      icon: "Zap",
      title: "Real-time Insights",
      description: "Live performance tracking with instant ROI updates and streak notifications",
      preview: "Get immediate feedback on every bet and track momentum in real-time"
    }
  ]

  const mockAdvancedData = {
    profitByBookmaker: [
      { name: "Bet365", profit: 450.50, bets: 45 },
      { name: "William Hill", profit: -123.75, bets: 28 },
      { name: "Betway", profit: 287.25, bets: 32 },
      { name: "Ladbrokes", profit: 89.50, bets: 19 }
    ],
    profitByBetType: [
      { name: "Match Winner", profit: 234.50, percentage: 35 },
      { name: "Over/Under", profit: 178.25, percentage: 28 },
      { name: "Both Teams to Score", profit: 145.75, percentage: 22 },
      { name: "Asian Handicap", profit: 87.50, percentage: 15 }
    ]
  }

  const getBookmakerChartOptions = () => ({
    chart: {
      type: "bar",
      toolbar: { show: false },
      background: "transparent"
    },
    theme: { mode: "dark" },
    colors: ["#D4AF37"],
    grid: {
      borderColor: "#374151",
      strokeDashArray: 4
    },
    xaxis: {
      categories: mockAdvancedData.profitByBookmaker.map(b => b.name),
      labels: { style: { colors: "#9CA3AF" } },
      axisBorder: { color: "#374151" }
    },
    yaxis: {
      labels: { 
        style: { colors: "#9CA3AF" },
        formatter: (value) => `$${value}`
      }
    },
    tooltip: {
      theme: "dark",
      y: {
        formatter: (value) => `$${value.toFixed(2)}`
      }
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: false,
        colors: {
          ranges: [{
            from: -200,
            to: 0,
            color: "#EF4444"
          }, {
            from: 0,
            to: 500,
            color: "#10B981"
          }]
        }
      }
    }
  })

  if (userPlan === "pro") {
    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">PRO Features</h1>
            <p className="text-gray-400">Advanced analytics and professional betting insights</p>
          </div>
          <Badge variant="pro" className="px-4 py-2">
            <ApperIcon name="Crown" className="h-4 w-4 mr-2" />
            PRO ACTIVE
          </Badge>
        </div>

        {/* Advanced Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Longest Win Streak"
            value="7 bets"
            icon="TrendingUp"
            color="success"
          />
          <MetricCard
            title="Best Bookmaker"
            value="Bet365"
            icon="Award"
            color="primary"
          />
          <MetricCard
            title="Most Profitable Type"
            value="Match Winner"
            icon="Target"
            color="success"
          />
          <MetricCard
            title="Monthly Goal"
            value="78%"
            icon="Flag"
            color="warning"
          />
        </div>

        {/* Advanced Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profit by Bookmaker */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Profit by Bookmaker</h3>
            <Chart
              options={getBookmakerChartOptions()}
              series={[{
                name: "Profit",
                data: mockAdvancedData.profitByBookmaker.map(b => b.profit)
              }]}
              type="bar"
              height={300}
            />
          </Card>

          {/* Bet Type Performance */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Performance by Bet Type</h3>
            <div className="space-y-4">
              {mockAdvancedData.profitByBetType.map((type, index) => (
                <div key={type.name} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div>
                    <div className="font-medium text-white">{type.name}</div>
                    <div className="text-sm text-gray-400">{type.percentage}% of total bets</div>
                  </div>
                  <div className={`font-bold ${type.profit >= 0 ? "text-success" : "text-error"}`}>
                    ${type.profit.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* PRO Tools */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <ApperIcon name="Download" className="h-8 w-8 text-primary mb-4" />
            <h3 className="font-semibold text-white mb-2">Export Reports</h3>
            <p className="text-gray-400 text-sm mb-4">Generate professional PDF and Excel reports</p>
            <Button size="sm" className="w-full">
              <ApperIcon name="FileDown" className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </Card>

          <Card className="p-6">
            <ApperIcon name="Bell" className="h-8 w-8 text-warning mb-4" />
            <h3 className="font-semibold text-white mb-2">Smart Alerts</h3>
            <p className="text-gray-400 text-sm mb-4">Automated bankroll and performance alerts</p>
            <Button variant="outline" size="sm" className="w-full">
              <ApperIcon name="Settings" className="h-4 w-4 mr-2" />
              Configure Alerts
            </Button>
          </Card>

          <Card className="p-6">
            <ApperIcon name="Target" className="h-8 w-8 text-success mb-4" />
            <h3 className="font-semibold text-white mb-2">Goal Tracking</h3>
            <p className="text-gray-400 text-sm mb-4">Set and track monthly profit targets</p>
            <Button variant="outline" size="sm" className="w-full">
              <ApperIcon name="Plus" className="h-4 w-4 mr-2" />
              Set Goals
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-full mb-6">
          <ApperIcon name="Crown" className="h-5 w-5 text-primary mr-2" />
          <span className="text-primary font-medium">PRO FEATURES</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Unlock Professional Betting Analytics
        </h1>
        <p className="text-xl text-gray-400">
          Take your betting strategy to the next level with advanced insights, 
          automated alerts, and professional reporting tools.
        </p>
      </div>

      {/* Pricing Card */}
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 bg-gradient-to-br from-surface to-secondary border-primary/30">
          <div className="text-center mb-8">
            <Badge variant="pro" className="mb-4">
              MOST POPULAR
            </Badge>
            <h2 className="text-3xl font-bold text-white mb-2">BetManager PRO</h2>
            <div className="mb-4">
              <span className="text-5xl font-black text-primary">$29.99</span>
              <span className="text-gray-400 ml-2">/month</span>
            </div>
            <p className="text-gray-400">
              Everything in Free, plus advanced analytics and professional tools
            </p>
          </div>

          <Button 
            size="xl" 
            className="w-full mb-6"
            onClick={handleUpgrade}
            loading={isUpgrading}
          >
            <ApperIcon name="Crown" className="h-6 w-6 mr-2" />
            Upgrade to PRO
          </Button>

          <div className="text-center text-sm text-gray-400">
            30-day money-back guarantee • Cancel anytime
          </div>
        </Card>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {proFeatures.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card hover className="p-6 h-full">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-lg">
                  <ApperIcon name={feature.icon} className="h-6 w-6 text-black" />
                </div>
                <Badge variant="pro" className="ml-auto text-xs">PRO</Badge>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">{feature.description}</p>
              <div className="text-sm text-primary bg-primary/10 p-3 rounded-lg border border-primary/20">
                {feature.preview}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Preview Section */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">See PRO in Action</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get a taste of the advanced analytics and insights available with PRO membership
          </p>
        </div>

        {/* Sample Advanced Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm z-10 flex items-center justify-center">
              <div className="text-center">
                <ApperIcon name="Lock" className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">PRO Feature</h3>
                <p className="text-gray-400 mb-4">Unlock advanced bookmaker analysis</p>
                <Button onClick={handleUpgrade}>
                  Upgrade Now
                </Button>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-6">Profit by Bookmaker</h3>
            <div className="h-64 flex items-end space-x-4">
              {mockAdvancedData.profitByBookmaker.map((bookmaker, index) => (
                <div key={bookmaker.name} className="flex-1 flex flex-col items-center">
                  <div 
                    className={`w-full rounded-t-lg ${bookmaker.profit >= 0 ? "bg-success/50" : "bg-error/50"}`}
                    style={{ height: `${Math.abs(bookmaker.profit) / 5}px` }}
                  />
                  <div className="mt-2 text-xs text-gray-400 text-center">
                    {bookmaker.name}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm z-10 flex items-center justify-center">
              <div className="text-center">
                <ApperIcon name="Crown" className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Premium Analytics</h3>
                <p className="text-gray-400 mb-4">Detailed performance breakdowns</p>
                <Button onClick={handleUpgrade}>
                  Get PRO Access
                </Button>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-6">Monthly Projections</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg border border-success/20">
                <span className="text-success">Conservative Target</span>
                <span className="font-bold text-success">$450/month</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-warning/10 rounded-lg border border-warning/20">
                <span className="text-warning">Realistic Target</span>
                <span className="font-bold text-warning">$750/month</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg border border-primary/20">
                <span className="text-primary">Optimistic Target</span>
                <span className="font-bold text-primary">$1,200/month</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Testimonials */}
      <div className="text-center space-y-8">
        <h2 className="text-3xl font-bold text-white mb-4">What PRO Users Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Marcus Thompson",
              role: "Professional Bettor", 
              quote: "PRO analytics helped me identify my most profitable betting patterns. ROI improved 40% in 2 months.",
              avatar: "🎯"
            },
            {
              name: "Lisa Chen",
              role: "Sports Trader",
              quote: "The bankroll alerts saved me from several bad streaks. The export features are perfect for tax season.",
              avatar: "📊"
            },
            {
              name: "David Martinez", 
              role: "Betting Analyst",
              quote: "Professional reports and projections give me confidence in my betting strategy. Worth every penny.",
              avatar: "💎"
            }
          ].map((testimonial, index) => (
            <Card key={testimonial.name} className="p-6">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">{testimonial.avatar}</div>
                <h4 className="font-semibold text-white">{testimonial.name}</h4>
                <p className="text-sm text-gray-400">{testimonial.role}</p>
              </div>
              <blockquote className="text-gray-300 italic text-sm">
                "{testimonial.quote}"
              </blockquote>
            </Card>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="text-center">
        <Card className="p-12 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border-primary/20">
          <ApperIcon name="Zap" className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Betting Strategy?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of professional bettors who use BetManager PRO to 
            maximize their profits and minimize their risks.
          </p>
          <Button 
            size="xl" 
            onClick={handleUpgrade}
            loading={isUpgrading}
            className="px-12 py-4 text-lg"
          >
            <ApperIcon name="Crown" className="h-6 w-6 mr-2" />
            Start PRO Trial - $29.99/month
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            30-day money-back guarantee • No setup fees • Cancel anytime
          </p>
        </Card>
      </div>
    </div>
  )
}

export default ProFeatures