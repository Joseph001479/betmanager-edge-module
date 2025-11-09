import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Chart from "react-apexcharts"
import { format } from "date-fns"
import { toast } from "react-toastify"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Card from "@/components/atoms/Card"
import Badge from "@/components/atoms/Badge"
import SearchBar from "@/components/molecules/SearchBar"
import MetricCard from "@/components/molecules/MetricCard"
import Modal from "@/components/molecules/Modal"
import FormField from "@/components/molecules/FormField"
import Loading from "@/components/ui/Loading"
import Error from "@/components/ui/Error"
import Empty from "@/components/ui/Empty"
import userService from "@/services/api/userService"
import subscriptionService from "@/services/api/subscriptionService"
import notificationService from "@/services/api/notificationService"

const Admin = () => {
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState(null)
  const [revenue, setRevenue] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [showNotificationModal, setShowNotificationModal] = useState(false)
  const [selectedUsers, setSelectedUsers] = useState([])

  const [notificationForm, setNotificationForm] = useState({
    title: "",
    message: "",
    type: "info",
    targetUsers: "all"
  })

  useEffect(() => {
    loadAdminData()
  }, [])

  const loadAdminData = async () => {
    setLoading(true)
    setError("")
    
    try {
      const [usersData, userStats, revenueData] = await Promise.all([
        userService.getAll(),
        userService.getUserStats(),
        subscriptionService.getRevenue()
      ])
      
      setUsers(usersData)
      setStats(userStats)
      setRevenue(revenueData)
    } catch (err) {
      setError("Failed to load admin data")
    } finally {
      setLoading(false)
    }
  }

const filteredUsers = users.filter(user => 
    user.email_c?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.display_name_c?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSendNotification = async (e) => {
    e.preventDefault()
    
    try {
if (notificationForm.targetUsers === "all") {
        // Send to all users
        for (const user of users) {
          await notificationService.create({
            user_id_c: user.Id,
            title_c: notificationForm.title,
            message_c: notificationForm.message,
            type_c: notificationForm.type
          })
        }
      } else {
        // Send to selected users
        for (const userId of selectedUsers) {
          await notificationService.create({
            userId: parseInt(userId),
            title: notificationForm.title,
            message: notificationForm.message,
            type: notificationForm.type
          })
        }
      }
      
      toast.success(`Notification sent to ${notificationForm.targetUsers === "all" ? "all users" : selectedUsers.length + " users"}`)
      setShowNotificationModal(false)
      setNotificationForm({
        title: "",
        message: "",
        type: "info",
        targetUsers: "all"
      })
      setSelectedUsers([])
    } catch (err) {
      toast.error("Failed to send notification")
    }
  }

  const getRevenueChartOptions = () => ({
    chart: {
      type: "area",
      toolbar: { show: false },
      background: "transparent"
    },
    theme: { mode: "dark" },
    colors: ["#D4AF37"],
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0.4,
        opacityFrom: 0.8,
        opacityTo: 0.1,
        stops: [0, 100]
      }
    },
    stroke: {
      width: 3,
      curve: "smooth"
    },
    grid: {
      borderColor: "#374151",
      strokeDashArray: 4
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      labels: { style: { colors: "#9CA3AF" } },
      axisBorder: { color: "#374151" }
    },
    yaxis: {
      labels: { 
        style: { colors: "#9CA3AF" },
        formatter: (value) => `$${value.toFixed(0)}`
      }
    },
    tooltip: {
      theme: "dark",
      y: {
        formatter: (value) => `$${value.toFixed(2)}`
      }
    }
  })

  const mockRevenueData = [2400, 2100, 2800, 3200, 3600, 4200]

  const getPlanBadgeVariant = (plan) => {
    return plan === "pro" ? "pro" : "default"
  }

  if (loading) return <Loading type="dashboard" />
  if (error) return <Error message={error} onRetry={loadAdminData} />

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage users, subscriptions, and platform analytics</p>
        </div>
        <div className="mt-4 lg:mt-0">
          <Button onClick={() => setShowNotificationModal(true)}>
            <ApperIcon name="Send" className="h-4 w-4 mr-2" />
            Send Notification
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Users"
          value={stats?.totalUsers || 0}
          icon="Users"
          color="primary"
        />
        <MetricCard
          title="PRO Subscribers"
          value={stats?.proUsers || 0}
          icon="Crown"
          color="success"
        />
        <MetricCard
          title="Monthly Revenue"
          value={`$${revenue?.monthlyRevenue?.toFixed(2) || "0.00"}`}
          icon="DollarSign"
          color="success"
        />
        <MetricCard
          title="New This Month"
          value={stats?.newThisMonth || 0}
          icon="UserPlus"
          color="info"
        />
      </div>

      {/* Revenue Chart & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Revenue Trend</h3>
            <Chart
              options={getRevenueChartOptions()}
              series={[{
                name: "Monthly Revenue",
                data: mockRevenueData
              }]}
              type="area"
              height={300}
            />
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Plan Distribution</h3>
              <ApperIcon name="PieChart" className="h-5 w-5 text-primary" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Free Users</span>
                <div className="flex items-center">
                  <span className="text-white font-medium mr-2">{stats?.freeUsers || 0}</span>
                  <Badge variant="default">FREE</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">PRO Users</span>
                <div className="flex items-center">
                  <span className="text-white font-medium mr-2">{stats?.proUsers || 0}</span>
                  <Badge variant="pro">PRO</Badge>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">
                {revenue?.activeSubscriptions || 0}
              </div>
              <div className="text-sm text-gray-400">Active Subscriptions</div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-success mb-2">
                ${revenue?.totalRevenue?.toFixed(0) || "0"}
              </div>
              <div className="text-sm text-gray-400">Total Revenue</div>
            </div>
          </Card>
        </div>
      </div>

      {/* User Management */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <h3 className="text-lg font-semibold text-white mb-4 lg:mb-0">User Management</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <SearchBar
              placeholder="Search users..."
              value={searchTerm}
              onChange={setSearchTerm}
              className="sm:w-64"
            />
            <Button variant="outline" size="sm">
              <ApperIcon name="Download" className="h-4 w-4 mr-2" />
              Export Users
            </Button>
          </div>
        </div>

        {filteredUsers.length === 0 ? (
          <Empty
            title="No users found"
            message="Try adjusting your search criteria"
            icon="Users"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedUsers(filteredUsers.map(u => u.Id.toString()))
                        } else {
                          setSelectedUsers([])
                        }
                      }}
                      className="rounded border-gray-600 bg-gray-700"
                    />
                  </th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">User</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Plan</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Joined</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {filteredUsers.map((user) => (
                  <motion.tr
                    key={user.Id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-800/50"
                  >
                    <td className="py-4 px-4">
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.Id.toString())}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedUsers([...selectedUsers, user.Id.toString()])
                          } else {
                            setSelectedUsers(selectedUsers.filter(id => id !== user.Id.toString()))
                          }
                        }}
                        className="rounded border-gray-600 bg-gray-700"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <div>
<div className="font-medium text-white">{user.display_name_c}</div>
                        <div className="text-sm text-gray-400">{user.email_c}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={getPlanBadgeVariant(user.plan)}>
                        {user.plan.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-gray-300">
                      {format(new Date(user.createdAt), "MMM dd, yyyy")}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="success">Active</Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <ApperIcon name="Eye" className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <ApperIcon name="Edit" className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-error hover:bg-error/10">
                          <ApperIcon name="Trash" className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Send Notification Modal */}
      <Modal
        isOpen={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
        title="Send Notification"
        size="lg"
      >
        <form onSubmit={handleSendNotification} className="space-y-6">
          <FormField
            label="Title"
            value={notificationForm.title}
            onChange={(value) => setNotificationForm({...notificationForm, title: value})}
            placeholder="Notification title"
            required
          />

          <FormField
            label="Message"
            value={notificationForm.message}
            onChange={(value) => setNotificationForm({...notificationForm, message: value})}
            placeholder="Notification message"
            required
          />

          <FormField
            type="select"
            label="Type"
            value={notificationForm.type}
            onChange={(value) => setNotificationForm({...notificationForm, type: value})}
            options={[
              { value: "info", label: "Info" },
              { value: "warning", label: "Warning" },
              { value: "promo", label: "Promotion" }
            ]}
            required
          />

          <FormField
            type="select"
            label="Send To"
            value={notificationForm.targetUsers}
            onChange={(value) => setNotificationForm({...notificationForm, targetUsers: value})}
            options={[
              { value: "all", label: "All Users" },
              { value: "selected", label: `Selected Users (${selectedUsers.length})` }
            ]}
            required
          />

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowNotificationModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              <ApperIcon name="Send" className="h-4 w-4 mr-2" />
              Send Notification
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Admin