import { getApperClient } from "@/services/apperClient"
import { toast } from "react-toastify"

class BetService {
  constructor() {
    this.tableName = 'bet_c'
  }

  async getAll(userId = null) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        fields: [
          {"field": {"Name": "Name"}},
          {"field": {"Name": "event_c"}},
          {"field": {"Name": "bet_type_c"}},
          {"field": {"Name": "bookmaker_c"}},
          {"field": {"Name": "odds_c"}},
          {"field": {"Name": "stake_c"}},
          {"field": {"Name": "result_c"}},
          {"field": {"Name": "profit_c"}},
          {"field": {"Name": "date_c"}},
          {"field": {"Name": "user_id_c"}},
          {"field": {"Name": "CreatedOn"}}
        ]
      }

      if (userId) {
        params.where = [{
          "FieldName": "user_id_c",
          "Operator": "EqualTo",
          "Values": [parseInt(userId)]
        }]
      }

      const response = await apperClient.fetchRecords(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return []
      }

      return response.data || []
    } catch (error) {
      console.error("Error fetching bets:", error?.response?.data?.message || error)
      return []
    }
  }

  async getById(id) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        fields: [
          {"field": {"Name": "Name"}},
          {"field": {"Name": "event_c"}},
          {"field": {"Name": "bet_type_c"}},
          {"field": {"Name": "bookmaker_c"}},
          {"field": {"Name": "odds_c"}},
          {"field": {"Name": "stake_c"}},
          {"field": {"Name": "result_c"}},
          {"field": {"Name": "profit_c"}},
          {"field": {"Name": "date_c"}},
          {"field": {"Name": "user_id_c"}},
          {"field": {"Name": "CreatedOn"}}
        ]
      }

      const response = await apperClient.getRecordById(this.tableName, parseInt(id), params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return null
      }

      return response.data
    } catch (error) {
      console.error(`Error fetching bet ${id}:`, error?.response?.data?.message || error)
      return null
    }
  }

  async create(betData) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      // Calculate profit based on result
      let profit = 0
      const result = betData.result_c || betData.result
      const odds = parseFloat(betData.odds_c || betData.odds)
      const stake = parseFloat(betData.stake_c || betData.stake)

      if (result === "won") {
        profit = stake * (odds - 1)
      } else if (result === "lost") {
        profit = -stake
      }
      // void bets have 0 profit

      const params = {
        records: [{
          Name: betData.event_c || betData.event || `Bet ${Date.now()}`,
          event_c: betData.event_c || betData.event,
          bet_type_c: betData.bet_type_c || betData.betType,
          bookmaker_c: betData.bookmaker_c || betData.bookmaker,
          odds_c: odds,
          stake_c: stake,
          result_c: result,
          profit_c: profit,
          date_c: betData.date_c || betData.date || new Date().toISOString().split('T')[0],
          user_id_c: parseInt(betData.user_id_c || betData.userId)
        }]
      }

      const response = await apperClient.createRecord(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return null
      }

      if (response.results) {
        const successful = response.results.filter(r => r.success)
        const failed = response.results.filter(r => !r.success)
        
        if (failed.length > 0) {
          console.error(`Failed to create ${failed.length} bets:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error creating bet:", error?.response?.data?.message || error)
      return null
    }
  }

  async update(id, betData) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const updateFields = {
        Id: parseInt(id)
      }

      // Only include fields that are being updated
      if (betData.event_c || betData.event) {
        updateFields.event_c = betData.event_c || betData.event
      }
      if (betData.bet_type_c || betData.betType) {
        updateFields.bet_type_c = betData.bet_type_c || betData.betType
      }
      if (betData.bookmaker_c || betData.bookmaker) {
        updateFields.bookmaker_c = betData.bookmaker_c || betData.bookmaker
      }
      if (betData.date_c || betData.date) {
        updateFields.date_c = betData.date_c || betData.date
      }

      // Handle odds, stake, result with profit calculation
      let recalculateProfit = false
      if (betData.odds_c || betData.odds) {
        updateFields.odds_c = parseFloat(betData.odds_c || betData.odds)
        recalculateProfit = true
      }
      if (betData.stake_c || betData.stake) {
        updateFields.stake_c = parseFloat(betData.stake_c || betData.stake)
        recalculateProfit = true
      }
      if (betData.result_c || betData.result) {
        updateFields.result_c = betData.result_c || betData.result
        recalculateProfit = true
      }

      // If profit-affecting fields changed, recalculate
      if (recalculateProfit) {
        // Get current bet data to fill in missing values
        const currentBet = await this.getById(id)
        if (currentBet) {
          const result = updateFields.result_c || currentBet.result_c
          const odds = updateFields.odds_c || currentBet.odds_c
          const stake = updateFields.stake_c || currentBet.stake_c
          
          let profit = 0
          if (result === "won") {
            profit = stake * (odds - 1)
          } else if (result === "lost") {
            profit = -stake
          }
          updateFields.profit_c = profit
        }
      }

      const params = {
        records: [updateFields]
      }

      const response = await apperClient.updateRecord(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return null
      }

      if (response.results) {
        const successful = response.results.filter(r => r.success)
        const failed = response.results.filter(r => !r.success)
        
        if (failed.length > 0) {
          console.error(`Failed to update ${failed.length} bets:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error updating bet:", error?.response?.data?.message || error)
      return null
    }
  }

  async delete(id) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        RecordIds: [parseInt(id)]
      }

      const response = await apperClient.deleteRecord(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return false
      }

      if (response.results) {
        const successful = response.results.filter(r => r.success)
        const failed = response.results.filter(r => !r.success)
        
        if (failed.length > 0) {
          console.error(`Failed to delete ${failed.length} bets:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0
      }
    } catch (error) {
      console.error("Error deleting bet:", error?.response?.data?.message || error)
      return false
    }
  }

  async getUserStats(userId) {
    try {
      const userBets = await this.getAll(userId)
      
      const totalBets = userBets.length
      const wonBets = userBets.filter(bet => bet.result_c === "won").length
      const lostBets = userBets.filter(bet => bet.result_c === "lost").length
      const voidBets = userBets.filter(bet => bet.result_c === "void").length
      
      const totalStaked = userBets.reduce((sum, bet) => sum + (bet.stake_c || 0), 0)
      const totalProfit = userBets.reduce((sum, bet) => sum + (bet.profit_c || 0), 0)
      const totalReturns = userBets
        .filter(bet => bet.result_c === "won")
        .reduce((sum, bet) => sum + (bet.stake_c || 0) + (bet.profit_c || 0), 0)
      
      const winRate = totalBets > 0 ? (wonBets / (totalBets - voidBets)) * 100 : 0
      const roi = totalStaked > 0 ? (totalProfit / totalStaked) * 100 : 0
      
      return {
        totalBets,
        wonBets,
        lostBets, 
        voidBets,
        totalStaked,
        totalProfit,
        totalReturns,
        winRate: parseFloat(winRate.toFixed(2)),
        roi: parseFloat(roi.toFixed(2)),
        avgOdds: totalBets > 0 ? parseFloat((userBets.reduce((sum, bet) => sum + (bet.odds_c || 0), 0) / totalBets).toFixed(2)) : 0,
        avgStake: totalBets > 0 ? parseFloat((totalStaked / totalBets).toFixed(2)) : 0
      }
    } catch (error) {
      console.error("Error calculating user stats:", error?.response?.data?.message || error)
      return {
        totalBets: 0,
        wonBets: 0,
        lostBets: 0,
        voidBets: 0,
        totalStaked: 0,
        totalProfit: 0,
        totalReturns: 0,
        winRate: 0,
        roi: 0,
        avgOdds: 0,
        avgStake: 0
      }
    }
  }

  async getMonthlyData(userId) {
    try {
      const userBets = await this.getAll(userId)
      const monthlyData = {}
      
      userBets.forEach(bet => {
        const month = new Date(bet.date_c).toISOString().substring(0, 7) // YYYY-MM
        if (!monthlyData[month]) {
          monthlyData[month] = {
            month,
            profit: 0,
            bets: 0,
            staked: 0
          }
        }
        monthlyData[month].profit += bet.profit_c || 0
        monthlyData[month].bets += 1
        monthlyData[month].staked += bet.stake_c || 0
      })

      return Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month))
    } catch (error) {
      console.error("Error getting monthly data:", error?.response?.data?.message || error)
      return []
    }
  }
}

export default new BetService()