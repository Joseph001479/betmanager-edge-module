import { getApperClient } from "@/services/apperClient"
import { toast } from "react-toastify"

class SubscriptionService {
  constructor() {
    this.tableName = 'subscription_c'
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
          {"field": {"Name": "plan_type_c"}},
          {"field": {"Name": "status_c"}},
          {"field": {"Name": "start_date_c"}},
          {"field": {"Name": "end_date_c"}},
          {"field": {"Name": "user_id_c"}},
          {"field": {"Name": "payment_provider_c"}},
          {"field": {"Name": "external_subscription_id_c"}}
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
      console.error("Error fetching subscriptions:", error?.response?.data?.message || error)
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
          {"field": {"Name": "plan_type_c"}},
          {"field": {"Name": "status_c"}},
          {"field": {"Name": "start_date_c"}},
          {"field": {"Name": "end_date_c"}},
          {"field": {"Name": "user_id_c"}},
          {"field": {"Name": "payment_provider_c"}},
          {"field": {"Name": "external_subscription_id_c"}}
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
      console.error(`Error fetching subscription ${id}:`, error?.response?.data?.message || error)
      return null
    }
  }

  async getByUserId(userId) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        fields: [
          {"field": {"Name": "Name"}},
          {"field": {"Name": "plan_type_c"}},
          {"field": {"Name": "status_c"}},
          {"field": {"Name": "start_date_c"}},
          {"field": {"Name": "end_date_c"}},
          {"field": {"Name": "user_id_c"}},
          {"field": {"Name": "payment_provider_c"}},
          {"field": {"Name": "external_subscription_id_c"}}
        ],
        where: [{
          "FieldName": "user_id_c",
          "Operator": "EqualTo",
          "Values": [parseInt(userId)]
        }]
      }

      const response = await apperClient.fetchRecords(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return null
      }

      return response.data && response.data.length > 0 ? response.data[0] : null
    } catch (error) {
      console.error(`Error fetching subscription for user ${userId}:`, error?.response?.data?.message || error)
      return null
    }
  }

  async create(subscriptionData) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        records: [{
          Name: `Subscription ${Date.now()}`,
          plan_type_c: subscriptionData.plan_type_c || subscriptionData.planType || "pro",
          status_c: subscriptionData.status_c || subscriptionData.status || "active",
          start_date_c: subscriptionData.start_date_c || subscriptionData.startDate || new Date().toISOString().split('T')[0],
          end_date_c: subscriptionData.end_date_c || subscriptionData.endDate,
          user_id_c: parseInt(subscriptionData.user_id_c || subscriptionData.userId),
          payment_provider_c: subscriptionData.payment_provider_c || subscriptionData.paymentProvider || "stripe",
          external_subscription_id_c: subscriptionData.external_subscription_id_c || subscriptionData.externalSubscriptionId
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
          console.error(`Failed to create ${failed.length} subscriptions:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error creating subscription:", error?.response?.data?.message || error)
      return null
    }
  }

  async update(id, subscriptionData) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const updateFields = {
        Id: parseInt(id)
      }

      if (subscriptionData.plan_type_c || subscriptionData.planType) {
        updateFields.plan_type_c = subscriptionData.plan_type_c || subscriptionData.planType
      }
      if (subscriptionData.status_c || subscriptionData.status) {
        updateFields.status_c = subscriptionData.status_c || subscriptionData.status
      }
      if (subscriptionData.end_date_c || subscriptionData.endDate) {
        updateFields.end_date_c = subscriptionData.end_date_c || subscriptionData.endDate
      }
      if (subscriptionData.payment_provider_c || subscriptionData.paymentProvider) {
        updateFields.payment_provider_c = subscriptionData.payment_provider_c || subscriptionData.paymentProvider
      }
      if (subscriptionData.external_subscription_id_c || subscriptionData.externalSubscriptionId) {
        updateFields.external_subscription_id_c = subscriptionData.external_subscription_id_c || subscriptionData.externalSubscriptionId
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
          console.error(`Failed to update ${failed.length} subscriptions:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error updating subscription:", error?.response?.data?.message || error)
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
          console.error(`Failed to delete ${failed.length} subscriptions:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0
      }
    } catch (error) {
      console.error("Error deleting subscription:", error?.response?.data?.message || error)
      return false
    }
  }

  async getRevenue() {
    try {
      const subscriptions = await this.getAll()
      const activeSubscriptions = subscriptions.filter(sub => sub.status_c === "active")
      const monthlyRevenue = activeSubscriptions.length * 29.99 // Assuming $29.99/month PRO plan
      const totalRevenue = subscriptions.length * 29.99
      
      return {
        monthlyRevenue: parseFloat(monthlyRevenue.toFixed(2)),
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        activeSubscriptions: activeSubscriptions.length,
        totalSubscriptions: subscriptions.length
      }
    } catch (error) {
      console.error("Error calculating revenue:", error?.response?.data?.message || error)
      return {
        monthlyRevenue: 0,
        totalRevenue: 0,
        activeSubscriptions: 0,
        totalSubscriptions: 0
      }
    }
  }
}

export default new SubscriptionService()