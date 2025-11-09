import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { motion } from "framer-motion"
import { toast } from "react-toastify"
import { format } from "date-fns"
import ApperIcon from "@/components/ApperIcon"
import Button from "@/components/atoms/Button"
import Card from "@/components/atoms/Card"
import Badge from "@/components/atoms/Badge"
import SearchBar from "@/components/molecules/SearchBar"
import Modal from "@/components/molecules/Modal"
import FormField from "@/components/molecules/FormField"
import Loading from "@/components/ui/Loading"
import Error from "@/components/ui/Error"
import Empty from "@/components/ui/Empty"
import betService from "@/services/api/betService"

const MyBets = () => {
  const [bets, setBets] = useState([])
  const [filteredBets, setFilteredBets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterResult, setFilterResult] = useState("all")
  const [sortBy, setSortBy] = useState("date")
  const [sortOrder, setSortOrder] = useState("desc")
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingBet, setEditingBet] = useState(null)
const { user } = useSelector(state => state.user)
  const currentUserId = user?.userId || 1
  const [editForm, setEditForm] = useState({
    date: "",
    event: "",
    betType: "",
    bookmaker: "",
    odds: "",
    stake: "",
    result: ""
  })

  useEffect(() => {
    loadBets()
  }, [])

  useEffect(() => {
    filterAndSortBets()
  }, [bets, searchTerm, filterResult, sortBy, sortOrder])

  const loadBets = async () => {
    setLoading(true)
    setError("")
    
    try {
      const data = await betService.getAll(currentUserId)
      setBets(data)
    } catch (err) {
      setError("Failed to load bets")
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortBets = () => {
    let filtered = [...bets]

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(bet => 
bet.event_c?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bet.bet_type_c?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bet.bookmaker_c?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply result filter
if (filterResult !== "all") {
      filtered = filtered.filter(bet => bet.result_c === filterResult)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
case "date":
          aValue = new Date(a.date_c)
          bValue = new Date(b.date_c)
          break
        case "profit":
          aValue = a.profit_c
          bValue = b.profit_c
          break
        case "stake":
          aValue = a.stake_c
          bValue = b.stake_c
          break
        case "odds":
          aValue = a.odds_c
          bValue = b.odds_c
          break
        default:
          aValue = a[sortBy]
          bValue = b[sortBy]
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    setFilteredBets(filtered)
  }

  const handleEditBet = (bet) => {
    setEditingBet(bet)
setEditForm({
      date: bet.date_c,
      event: bet.event_c,
      betType: bet.bet_type_c,
      bookmaker: bet.bookmaker_c,
      odds: bet.odds_c.toString(),
      stake: bet.stake_c.toString(),
      result: bet.result_c
    })
    setShowEditModal(true)
  }

  const handleUpdateBet = async (e) => {
    e.preventDefault()
    
    try {
      const updateData = {
date_c: editForm.date,
        event_c: editForm.event,
        bet_type_c: editForm.betType,
        bookmaker_c: editForm.bookmaker,
        odds_c: parseFloat(editForm.odds),
        stake_c: parseFloat(editForm.stake),
        result_c: editForm.result
      }
      
      await betService.update(editingBet.Id, updateData)
      toast.success("Bet updated successfully!")
      setShowEditModal(false)
      setEditingBet(null)
      loadBets()
    } catch (err) {
      toast.error("Failed to update bet")
    }
  }

  const handleDeleteBet = async (betId) => {
    if (!confirm("Are you sure you want to delete this bet?")) return
    
    try {
      await betService.delete(betId)
      toast.success("Bet deleted successfully!")
      loadBets()
    } catch (err) {
      toast.error("Failed to delete bet")
    }
  }

  const getResultBadgeVariant = (result) => {
    switch (result) {
      case "won": return "success"
      case "lost": return "error"
      case "void": return "warning"
      default: return "default"
    }
  }

  const getResultIcon = (result) => {
    switch (result) {
      case "won": return "CheckCircle"
      case "lost": return "XCircle"
      case "void": return "AlertCircle"
      default: return "Circle"
    }
  }

  if (loading) return <Loading type="table" />
  if (error) return <Error message={error} onRetry={loadBets} />

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Bets</h1>
          <p className="text-gray-400">Manage and track all your betting activity</p>
        </div>
        <div className="mt-4 lg:mt-0">
          <Button>
            <ApperIcon name="Plus" className="h-4 w-4 mr-2" />
            Add New Bet
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <SearchBar
            placeholder="Search bets..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
          
          <select
            value={filterResult}
            onChange={(e) => setFilterResult(e.target.value)}
            className="px-4 py-2.5 bg-surface border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="all">All Results</option>
            <option value="won">Won</option>
            <option value="lost">Lost</option>
            <option value="void">Void</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2.5 bg-surface border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="date">Sort by Date</option>
            <option value="profit">Sort by Profit</option>
            <option value="stake">Sort by Stake</option>
            <option value="odds">Sort by Odds</option>
          </select>

          <Button
            variant="outline"
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          >
            <ApperIcon 
              name={sortOrder === "asc" ? "ArrowUp" : "ArrowDown"} 
              className="h-4 w-4 mr-2" 
            />
            {sortOrder === "asc" ? "Ascending" : "Descending"}
          </Button>
        </div>
      </Card>

      {/* Bets List */}
      {filteredBets.length === 0 ? (
        <Empty
          title="No bets found"
          message={searchTerm || filterResult !== "all" 
            ? "Try adjusting your search or filters" 
            : "Start tracking your bets by adding your first one"
          }
          onAction={() => {}}
          actionText="Add Your First Bet"
          icon="Target"
        />
      ) : (
        <div className="space-y-4">
          {filteredBets.map((bet, index) => (
<motion.div
              key={bet.Id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card hover className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  {/* Bet Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <ApperIcon 
                          name={getResultIcon(bet.result_c)} 
                          className={`h-5 w-5 ${
                            bet.result_c === "won" ? "text-success" :
                            bet.result_c === "lost" ? "text-error" : "text-warning"
                          }`} 
                        />
                        <span className="font-semibold text-white text-lg">
                          {bet.event_c}
                        </span>
                      </div>
                      <Badge variant={getResultBadgeVariant(bet.result_c)}>
                        {bet.result_c?.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center">
                        <ApperIcon name="Calendar" className="h-4 w-4 mr-1" />
                        {format(new Date(bet.date_c), "MMM dd, yyyy")}
                      </span>
                      <span className="flex items-center">
                        <ApperIcon name="Tag" className="h-4 w-4 mr-1" />
                        {bet.bet_type_c}
                      </span>
                      <span className="flex items-center">
                        <ApperIcon name="Building" className="h-4 w-4 mr-1" />
                        {bet.bookmaker_c}
                      </span>
                    </div>
                  </div>

                  {/* Bet Details */}
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <div className="text-sm text-gray-400">Stake</div>
                      <div className="font-medium text-white">${bet.stake.toFixed(2)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">Odds</div>
                      <div className="font-medium text-white">{bet.odds.toFixed(2)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-400">Profit/Loss</div>
                      <div className={`font-bold text-lg ${
                        bet.profit >= 0 ? "text-success" : "text-error"
                      }`}>
                        {bet.profit >= 0 ? "+" : ""}${bet.profit.toFixed(2)}
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditBet(bet)}
                      >
                        <ApperIcon name="Edit" className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBet(bet.Id)}
                        className="text-error hover:bg-error/10"
                      >
                        <ApperIcon name="Trash" className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Edit Bet Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Bet"
        size="lg"
      >
        <form onSubmit={handleUpdateBet} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              type="date"
              label="Date"
              value={editForm.date}
              onChange={(value) => setEditForm({...editForm, date: value})}
              required
            />
            <FormField
              label="Event"
              value={editForm.event}
              onChange={(value) => setEditForm({...editForm, event: value})}
              placeholder="e.g., Manchester United vs Liverpool"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              type="select"
              label="Bet Type"
              value={editForm.betType}
              onChange={(value) => setEditForm({...editForm, betType: value})}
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
              value={editForm.bookmaker}
              onChange={(value) => setEditForm({...editForm, bookmaker: value})}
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
              value={editForm.odds}
              onChange={(value) => setEditForm({...editForm, odds: value})}
              step="0.01"
              min="1"
              required
            />
            <FormField
              type="number"
              label="Stake ($)"
              value={editForm.stake}
              onChange={(value) => setEditForm({...editForm, stake: value})}
              step="0.01"
              min="0"
              required
            />
            <FormField
              type="select"
              label="Result"
              value={editForm.result}
              onChange={(value) => setEditForm({...editForm, result: value})}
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
              onClick={() => setShowEditModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              <ApperIcon name="Save" className="h-4 w-4 mr-2" />
              Update Bet
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default MyBets