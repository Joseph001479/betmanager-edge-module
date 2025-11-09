import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { motion } from "framer-motion"
import Chart from "react-apexcharts"
import { format, startOfMonth, endOfMonth, eachMonthOfInterval } from "date-fns"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Card from "@/components/atoms/Card"
import Badge from "@/components/atoms/Badge"
import MetricCard from "@/components/molecules/MetricCard"
import Loading from "@/components/ui/Loading"
import Error from "@/components/ui/Error"
import Empty from "@/components/ui/Empty"
import betService from "@/services/api/betService"

const Reports = () => {
  const [stats, setStats] = useState(null)
  const [monthlyData, setMonthlyData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [timeRange, setTimeRange] = useState("6m") // 1m, 3m, 6m, 1y, all
  const [chartType, setChartType] = useState("line") // line, bar, area
  const [userPlan] = useState("free") // Mock user plan - change to "pro" to see PRO features
const { user } = useSelector(state => state.user)
  const currentUserId = user?.userId || 1
  useEffect(() => {
    loadReportsData()
  }, [timeRange])

  const loadReportsData = async () => {
    setLoading(true)
    setError("")
    
    try {
      const [statsData, monthlyChartData] = await Promise.all([
        betService.getUserStats(currentUserId),
        betService.getMonthlyData(currentUserId)
      ])
      
      setStats(statsData)
      setMonthlyData(monthlyChartData)
    } catch (err) {
      setError("Failed to load reports data")
    } finally {
      setLoading(false)
    }
  }

  const getFilteredData = () => {
    if (!monthlyData.length) return []
    
    const now = new Date()
    let startDate
    
    switch (timeRange) {
      case "1m":
        startDate = startOfMonth(now)
        break
      case "3m":
        startDate = new Date(now.getFullYear(), now.getMonth() - 3, 1)
        break
      case "6m":
        startDate = new Date(now.getFullYear(), now.getMonth() - 6, 1)
        break
      case "1y":
        startDate = new Date(now.getFullYear() - 1, now.getMonth(), 1)
        break
      default:
        return monthlyData
    }
    
    return monthlyData.filter(item => new Date(item.month) >= startDate)
  }

  const getChartOptions = () => {
    const filteredData = getFilteredData()
    
    return {
      chart: {
        type: chartType,
        toolbar: { show: userPlan === "pro" },
        background: "transparent",
        animations: {
          enabled: true,
          easing: "easeinout",
          speed: 800
        }
      },
      theme: { mode: "dark" },
      colors: ["#D4AF37", "#10B981", "#EF4444"],
      stroke: {
        width: chartType === "line" ? 3 : 1,
        curve: "smooth"
      },
      fill: {
        type: chartType === "area" ? "gradient" : "solid",
        gradient: {
          shadeIntensity: 0.4,
          opacityFrom: 0.8,
          opacityTo: 0.1,
          stops: [0, 100]
        }
      },
      grid: {
        borderColor: "#374151",
        strokeDashArray: 4,
        xaxis: { lines: { show: true } },
        yaxis: { lines: { show: true } }
      },
      xaxis: {
        categories: filteredData.map(d => format(new Date(d.month), "MMM yyyy")),
        labels: { 
          style: { colors: "#9CA3AF" },
          rotate: -45
        },
        axisBorder: { color: "#374151" },
        axisTicks: { color: "#374151" }
      },
      yaxis: {
        labels: { 
          style: { colors: "#9CA3AF" },
          formatter: (value) => `$${value.toFixed(0)}`
        },
        axisBorder: { color: "#374151" }
      },
      tooltip: {
        theme: "dark",
        style: {
          fontSize: "14px",
          color: "#FFFFFF"
        },
        y: {
          formatter: (value) => `$${value.toFixed(2)}`
        }
      },
      legend: {
        labels: { colors: "#9CA3AF" },
        position: "top",
        horizontalAlign: "right"
      },
      dataLabels: {
        enabled: chartType === "bar",
        style: { colors: ["#FFFFFF"] }
      }
    }
  }

  const getChartSeries = () => {
    const filteredData = getFilteredData()
    
    return [
      {
        name: "Profit/Loss",
data: filteredData.map(d => d.profit)
      },
      {
        name: "Stakes",
        data: filteredData.map(d => d.staked)
      }
    ]
  }

  const getPieChartData = () => {
    if (!stats) return { series: [], labels: [] }
    
    return {
      series: [stats.wonBets, stats.lostBets, stats.voidBets],
      labels: ["Won", "Lost", "Void"],
      colors: ["#10B981", "#EF4444", "#F59E0B"]
    }
  }

  if (loading) return <Loading type="dashboard" />
  if (error) return <Error message={error} onRetry={loadReportsData} />

  const filteredData = getFilteredData()
  const pieData = getPieChartData()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Reports & Analytics</h1>
          <p className="text-gray-400">Analyze your betting performance and optimize your strategy</p>
        </div>
        <div className="mt-4 lg:mt-0 flex items-center space-x-4">
          {userPlan === "free" && (
            <Badge variant="warning">
              <ApperIcon name="Lock" className="h-4 w-4 mr-2" />
              Upgrade to PRO for advanced features
            </Badge>
          )}
          {userPlan === "pro" && (
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <ApperIcon name="Download" className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline" size="sm">
                <ApperIcon name="FileSpreadsheet" className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total P&L"
          value={`$${stats?.totalProfit?.toFixed(2) || "0.00"}`}
          icon="TrendingUp"
          color={stats?.totalProfit >= 0 ? "success" : "error"}
          trend={stats?.totalProfit >= 0 ? "up" : "down"}
          trendValue={`${stats?.roi?.toFixed(1) || "0.0"}%`}
        />
        <MetricCard
          title="Win Rate"
          value={`${stats?.winRate?.toFixed(1) || "0.0"}%`}
          icon="Target"
          color={stats?.winRate >= 50 ? "success" : "warning"}
        />
        <MetricCard
          title="Average Odds"
          value={stats?.avgOdds?.toFixed(2) || "0.00"}
          icon="TrendingUp"
          color="primary"
        />
        <MetricCard
          title="Total Bets"
          value={stats?.totalBets || 0}
          icon="BarChart3"
          color="default"
        />
      </div>

      {/* Controls */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-300">Time Range:</span>
            <div className="flex items-center space-x-2">
              {[
                { value: "1m", label: "1M" },
                { value: "3m", label: "3M" },
                { value: "6m", label: "6M" },
                { value: "1y", label: "1Y" },
                { value: "all", label: "All" }
              ].map((range) => (
                <Button
                  key={range.value}
                  variant={timeRange === range.value ? "primary" : "ghost"}
                  size="sm"
                  onClick={() => setTimeRange(range.value)}
                  disabled={userPlan === "free" && range.value !== "6m"}
                >
                  {range.label}
                  {userPlan === "free" && range.value !== "6m" && (
                    <ApperIcon name="Lock" className="h-3 w-3 ml-1" />
                  )}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-300">Chart Type:</span>
            <div className="flex items-center space-x-2">
              {[
                { value: "line", icon: "TrendingUp", label: "Line" },
                { value: "bar", icon: "BarChart3", label: "Bar" },
                { value: "area", icon: "Mountain", label: "Area" }
              ].map((type) => (
                <Button
                  key={type.value}
                  variant={chartType === type.value ? "primary" : "ghost"}
                  size="sm"
                  onClick={() => setChartType(type.value)}
                  disabled={userPlan === "free" && type.value !== "line"}
                >
                  <ApperIcon name={type.icon} className="h-4 w-4" />
                  {userPlan === "free" && type.value !== "line" && (
                    <ApperIcon name="Lock" className="h-3 w-3 ml-1" />
                  )}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Performance Chart */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Performance Over Time</h3>
              <div className="flex items-center space-x-2">
                <ApperIcon name="BarChart3" className="h-5 w-5 text-primary" />
                {userPlan === "free" && (
                  <Badge variant="warning" className="text-xs">
                    Limited Features
                  </Badge>
                )}
              </div>
            </div>
            
            {filteredData.length > 0 ? (
              <Chart
                options={getChartOptions()}
                series={getChartSeries()}
                type={chartType}
                height={400}
              />
            ) : (
              <Empty
                title="No data for selected period"
                message="Try selecting a different time range or add more bets"
                icon="BarChart3"
              />
            )}
          </Card>
        </div>

        {/* Bet Results Distribution */}
        <div>
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Results Distribution</h3>
              {userPlan === "free" && (
                <Badge variant="warning" className="text-xs">
                  <ApperIcon name="Lock" className="h-3 w-3 mr-1" />
                  Basic View
                </Badge>
              )}
            </div>
            
            {stats && stats.totalBets > 0 ? (
              <Chart
                options={{
                  chart: { type: "donut", background: "transparent" },
                  theme: { mode: "dark" },
                  colors: pieData.colors,
                  labels: pieData.labels,
                  legend: {
                    position: "bottom",
                    labels: { colors: "#9CA3AF" }
                  },
                  plotOptions: {
                    pie: {
                      donut: {
                        size: "70%",
                        labels: {
                          show: true,
                          total: {
                            show: true,
                            label: "Total Bets",
                            color: "#FFFFFF"
                          }
                        }
                      }
                    }
                  },
                  tooltip: {
                    theme: "dark",
                    y: {
                      formatter: (value) => `${value} bets`
                    }
                  }
                }}
                series={pieData.series}
                type="donut"
                height={300}
              />
            ) : (
              <Empty
                title="No bet data"
                message="Add some bets to see distribution"
                icon="PieChart"
              />
            )}
          </Card>

          {/* Quick Stats */}
          <div className="space-y-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Best Winning Streak</span>
                <span className="font-medium text-success">
                  {userPlan === "pro" ? "7 bets" : "—"}
                </span>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Avg Stake</span>
                <span className="font-medium text-white">
                  ${stats?.avgStake?.toFixed(2) || "0.00"}
                </span>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Best Month</span>
                <span className="font-medium text-primary">
                  {userPlan === "pro" ? "Mar 2024" : "—"}
                </span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* PRO Features Teaser */}
      {userPlan === "free" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Card className="p-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <div className="max-w-2xl mx-auto">
              <ApperIcon name="Crown" className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">
                Unlock Advanced Analytics with PRO
              </h3>
              <p className="text-gray-400 mb-6">
                Get detailed profit breakdowns by bookmaker, bet type, and sport. 
                Set up automated alerts, export reports, and access advanced projections.
              </p>
              <Button size="lg">
                <ApperIcon name="Zap" className="h-5 w-5 mr-2" />
                Upgrade to PRO - $29.99/month
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default Reports