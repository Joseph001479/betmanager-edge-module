import { getApperClient } from "@/services/apperClient"
import { toast } from "react-toastify"

class UserService {
  constructor() {
    this.tableName = 'user_c'
  }

  async getAll() {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        fields: [
          {"field": {"Name": "Name"}},
          {"field": {"Name": "display_name_c"}},
          {"field": {"Name": "email_c"}},
          {"field": {"Name": "plan_c"}},
          {"field": {"Name": "subscription_status_c"}},
          {"field": {"Name": "theme_c"}},
          {"field": {"Name": "CreatedOn"}}
        ]
      }

      const response = await apperClient.fetchRecords(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return []
      }

      return response.data || []
    } catch (error) {
      console.error("Error fetching users:", error?.response?.data?.message || error)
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
          {"field": {"Name": "display_name_c"}},
          {"field": {"Name": "email_c"}},
          {"field": {"Name": "plan_c"}},
          {"field": {"Name": "subscription_status_c"}},
          {"field": {"Name": "theme_c"}},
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
      console.error(`Error fetching user ${id}:`, error?.response?.data?.message || error)
      return null
    }
  }

  async create(userData) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        records: [{
          Name: userData.display_name_c || userData.displayName || userData.name || `User ${Date.now()}`,
          display_name_c: userData.display_name_c || userData.displayName || userData.name,
          email_c: userData.email_c || userData.email,
          plan_c: userData.plan_c || userData.plan || "free",
          subscription_status_c: userData.subscription_status_c || userData.subscriptionStatus || "inactive",
          theme_c: userData.theme_c || userData.theme || "dark"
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
          console.error(`Failed to create ${failed.length} users:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error creating user:", error?.response?.data?.message || error)
      return null
    }
  }

  async update(id, userData) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const updateFields = {
        Id: parseInt(id)
      }

      if (userData.display_name_c || userData.displayName) {
        updateFields.display_name_c = userData.display_name_c || userData.displayName
        updateFields.Name = userData.display_name_c || userData.displayName
      }
      if (userData.email_c || userData.email) {
        updateFields.email_c = userData.email_c || userData.email
      }
      if (userData.plan_c || userData.plan) {
        updateFields.plan_c = userData.plan_c || userData.plan
      }
      if (userData.subscription_status_c || userData.subscriptionStatus) {
        updateFields.subscription_status_c = userData.subscription_status_c || userData.subscriptionStatus
      }
      if (userData.theme_c || userData.theme) {
        updateFields.theme_c = userData.theme_c || userData.theme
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
          console.error(`Failed to update ${failed.length} users:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error updating user:", error?.response?.data?.message || error)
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
          console.error(`Failed to delete ${failed.length} users:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0
      }
    } catch (error) {
      console.error("Error deleting user:", error?.response?.data?.message || error)
      return false
    }
  }

  async getUserStats() {
    try {
      const users = await this.getAll()
      
      const totalUsers = users.length
      const freeUsers = users.filter(u => u.plan_c === "free").length
      const proUsers = users.filter(u => u.plan_c === "pro").length
      const newThisMonth = users.filter(u => {
        const created = new Date(u.CreatedOn)
        const now = new Date()
        return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear()
      }).length

      return {
        totalUsers,
        freeUsers,
        proUsers,
        newThisMonth
      }
    } catch (error) {
      console.error("Error calculating user stats:", error?.response?.data?.message || error)
      return {
        totalUsers: 0,
        freeUsers: 0,
        proUsers: 0,
        newThisMonth: 0
      }
    }
  }
}

export default new UserService()