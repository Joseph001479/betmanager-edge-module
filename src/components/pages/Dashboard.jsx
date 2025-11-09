import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { motion } from "framer-motion"
import { toast } from "react-toastify"
import Chart from "react-apexcharts"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Card from "@/components/atoms/Card"
import Badge from "@/components/atoms/Badge"
import MetricCard from "@/components/molecules/MetricCard"
import Modal from "@/components/molecules/Modal"
import FormField from "@/components/molecules/FormField"
import Loading from "@/components/ui/Loading"
import Error from "@/components/ui/Error"
import Empty from "@/components/ui/Empty"
import betService from "@/services/api/betService"

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [monthlyData, setMonthlyData] = useState([])
  const [recentBets, setRecentBets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showAddBetModal, setShowAddBetModal] = useState(false)
  const [userPlan] = useState("free") // Mock user plan
const { user } = useSelector(state => state.user)
  const currentUserId = user?.userId || 1
  const [betForm, setBetForm] = useState({
    date: new Date().toISOString().split('T')[0],
    event: "",
    betType: "",
    bookmaker: "",
    odds: "",
    stake: "",
    result: ""
  })

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setLoading(true)
    setError("")
    
    try {
      const [statsData, monthlyChartData, betsData] = await Promise.all([
        betService.getUserStats(currentUserId),
        betService.getMonthlyData(currentUserId), 
        betService.getAll(currentUserId)
      ])
      
      setStats(statsData)
      setMonthlyData(monthlyChartData)
      setRecentBets(betsData.slice(0, 5)) // Show last 5 bets
    } catch (err) {
      setError("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }

  const handleAddBet = async (e) => {
    e.preventDefault()
    
try {
      const betData = {
        ...betForm,
        user_id_c: currentUserId,
        odds_c: parseFloat(betForm.odds),
        stake_c: parseFloat(betForm.stake)
      }
      
      await betService.create(betData)
      toast.success("Bet added successfully!")
      setShowAddBetModal(false)
      setBetForm({
        date: new Date().toISOString().split('T')[0],
        event: "",
        betType: "", 
        bookmaker: "",
        odds: "",
        stake: "",
        result: ""
      })
      loadDashboardData()
    } catch (err) {
      toast.error("Failed to add bet")
    }
  }

  const getChartOptions = () => ({
    chart: {
      type: "line",
      toolbar: { show: false },
      background: "transparent"
    },
    theme: { mode: "dark" },
    colors: ["#D4AF37", "#10B981", "#EF4444"],
    stroke: {
      width: 3,
      curve: "smooth"
    },
    grid: {
      borderColor: "#374151",
      strokeDashArray: 4
    },
    xaxis: {
      categories: monthlyData.map(d => d.month),
      labels: { style: { colors: "#9CA3AF" } },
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
        fontSize: "12px",
        color: "#FFFFFF"
      },
      y: {
        formatter: (value) => `$${value.toFixed(2)}`
      }
    },
    legend: {
      labels: { colors: "#9CA3AF" },
      position: "bottom"
    }
  })

  const getResultBadgeVariant = (result) => {
    switch (result) {
      case "won": return "success"
      case "lost": return "error"
      case "void": return "warning"
      default: return "default"
    }
  }

  if (loading) return <Loading type="dashboard" />
  if (error) return <Error message={error} onRetry={loadDashboardData} />

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Track your betting performance and optimize your strategy</p>
        </div>
        <div className="mt-4 lg:mt-0 flex items-center space-x-4">
          {userPlan === "free" && (
            <Badge variant="warning" className="px-4 py-2">
              <ApperIcon name="Crown" className="h-4 w-4 mr-2" />
              Upgrade to PRO for advanced features
            </Badge>
          )}
          <Button onClick={() => setShowAddBetModal(true)}>
            <ApperIcon name="Plus" className="h-4 w-4 mr-2" />
            Add Bet
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <MetricCard
          title="Total Profit"
          value={`$${stats?.totalProfit?.toFixed(2) || "0.00"}`}
          icon="TrendingUp"
          color={stats?.totalProfit >= 0 ? "success" : "error"}
          trend={stats?.totalProfit >= 0 ? "up" : "down"}
          trendValue={`${stats?.roi?.toFixed(1) || "0.0"}%`}
        />
        <MetricCard
          title="Total Staked"
          value={`$${stats?.totalStaked?.toFixed(2) || "0.00"}`}
          icon="DollarSign"
          color="default"
        />
        <MetricCard
          title="Win Rate"
          value={`${stats?.winRate?.toFixed(1) || "0.0"}%`}
          icon="Target"
          color={stats?.winRate >= 50 ? "success" : "warning"}
        />
        <MetricCard
          title="ROI"
          value={`${stats?.roi?.toFixed(1) || "0.0"}%`}
          icon="Percent"
          color={stats?.roi >= 0 ? "success" : "error"}
        />
        <MetricCard
          title="Total Bets"
          value={stats?.totalBets || 0}
          icon="BarChart3"
          color="primary"
        />
      </div>

      {/* Charts and Recent Bets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Chart */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Monthly Performance</h3>
              {userPlan === "free" && (
                <Badge variant="warning">
                  <ApperIcon name="Lock" className="h-3 w-3 mr-1" />
                  PRO Feature
                </Badge>
              )}
            </div>
            
            {monthlyData.length > 0 ? (
              <Chart
                options={getChartOptions()}
                series={[
                  {
name: "Profit",
                    data: monthlyData.map(d => d.profit)
                  }
                ]}
                type="line"
                height={300}
              />
            ) : (
              <Empty
                title="No betting data yet"
                message="Start adding your bets to see performance charts"
                onAction={() => setShowAddBetModal(true)}
                actionText="Add Your First Bet"
                icon="BarChart3"
              />
            )}
          </Card>
        </div>

        {/* Recent Bets */}
        <div>
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Bets</h3>
              <Button variant="ghost" size="sm">
                <ApperIcon name="ExternalLink" className="h-4 w-4" />
              </Button>
            </div>
            
            {recentBets.length > 0 ? (
              <div className="space-y-4">
{recentBets.map((bet) => (
                  <div key={bet.Id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-white text-sm truncate">
                        {bet.event_c}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {bet.bet_type_c} • {bet.bookmaker_c}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        ${bet.stake_c} @ {bet.odds_c}
                      </div>
                    </div>
                    <div className="ml-3 text-right">
                      <Badge variant={getResultBadgeVariant(bet.result_c)} className="mb-2">
                        {bet.result_c}
                      </Badge>
                      <div className={`text-sm font-medium ${bet.profit_c >= 0 ? "text-success" : "text-error"}`}>
                        {bet.profit_c >= 0 ? "+" : ""}${bet.profit_c.toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Empty
                title="No bets yet"
                message="Add your first bet to start tracking"
                onAction={() => setShowAddBetModal(true)}
                actionText="Add Bet"
                icon="Target"
              />
            )}
          </Card>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-success mb-2">{stats?.wonBets || 0}</div>
          <div className="text-sm text-gray-400">Won Bets</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-error mb-2">{stats?.lostBets || 0}</div>
          <div className="text-sm text-gray-400">Lost Bets</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-warning mb-2">{stats?.voidBets || 0}</div>
          <div className="text-sm text-gray-400">Void Bets</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-2xl font-bold text-primary mb-2">{stats?.avgOdds || "0.00"}</div>
          <div className="text-sm text-gray-400">Avg Odds</div>
        </Card>
      </div>

      {/* Add Bet Modal */}
      <Modal
        isOpen={showAddBetModal}
        onClose={() => setShowAddBetModal(false)}
        title="Add New Bet"
        size="lg"
      >
        <form onSubmit={handleAddBet} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              type="date"
              label="Date"
              value={betForm.date}
              onChange={(value) => setBetForm({...betForm, date: value})}
              required
            />
            <FormField
              label="Event"
              value={betForm.event}
              onChange={(value) => setBetForm({...betForm, event: value})}
              placeholder="e.g., Manchester United vs Liverpool"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              type="select"
              label="Bet Type"
              value={betForm.betType}
              onChange={(value) => setBetForm({...betForm, betType: value})}
              options={[
                { value: "Match Winner", label: "Match Winner" },
                { value: "Over/Under Goals", label: "Over/Under Goals" },
                { value: "Both Teams to Score", label: "Both Teams to Score" },
                { value: "Asian Handicap", label: "Asian Handicap" },
                { value: "Correct Score", label: "Correct Score" },
                { value: "First Half Winner", label: "First Half Winner" }
              ]}
              required
            />
            <FormField
              type="select"
              label="Bookmaker"
              value={betForm.bookmaker}
              onChange={(value) => setBetForm({...betForm, bookmaker: value})}
              options={[
                { value: "Bet365", label: "Bet365" },
                { value: "William Hill", label: "William Hill" },
                { value: "Betway", label: "Betway" },
                { value: "Ladbrokes", label: "Ladbrokes" },
                { value: "Unibet", label: "Unibet" },
                { value: "888Sport", label: "888Sport" }
              ]}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField
              type="number"
              label="Odds"
              value={betForm.odds}
              onChange={(value) => setBetForm({...betForm, odds: value})}
              placeholder="e.g., 2.50"
              step="0.01"
              min="1"
              required
            />
            <FormField
              type="number"
              label="Stake ($)"
              value={betForm.stake}
              onChange={(value) => setBetForm({...betForm, stake: value})}
              placeholder="e.g., 100"
              step="0.01"
              min="0"
              required
            />
            <FormField
              type="select"
              label="Result"
              value={betForm.result}
              onChange={(value) => setBetForm({...betForm, result: value})}
              options={[
                { value: "won", label: "Won" },
                { value: "lost", label: "Lost" },
                { value: "void", label: "Void" }
              ]}
              required
            />
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAddBetModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              <ApperIcon name="Plus" className="h-4 w-4 mr-2" />
              Add Bet
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Dashboard