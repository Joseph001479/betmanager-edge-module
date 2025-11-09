import { getApperClient } from "@/services/apperClient"
import { toast } from "react-toastify"

class NotificationService {
  constructor() {
    this.tableName = 'notification_c'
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
          {"field": {"Name": "title_c"}},
          {"field": {"Name": "message_c"}},
          {"field": {"Name": "type_c"}},
          {"field": {"Name": "read_c"}},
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
      console.error("Error fetching notifications:", error?.response?.data?.message || error)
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
          {"field": {"Name": "title_c"}},
          {"field": {"Name": "message_c"}},
          {"field": {"Name": "type_c"}},
          {"field": {"Name": "read_c"}},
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
      console.error(`Error fetching notification ${id}:`, error?.response?.data?.message || error)
      return null
    }
  }

  async create(notificationData) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        records: [{
          Name: notificationData.title || `Notification ${Date.now()}`,
          title_c: notificationData.title,
          message_c: notificationData.message,
          type_c: notificationData.type,
          read_c: false,
          user_id_c: parseInt(notificationData.userId || notificationData.user_id_c)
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
          console.error(`Failed to create ${failed.length} notifications:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error creating notification:", error?.response?.data?.message || error)
      return null
    }
  }

  async markAsRead(id) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        records: [{
          Id: parseInt(id),
          read_c: true
        }]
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
          console.error(`Failed to mark ${failed.length} notifications as read:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0 ? successful[0].data : null
      }
    } catch (error) {
      console.error("Error marking notification as read:", error?.response?.data?.message || error)
      return null
    }
  }

  async markAllAsRead(userId) {
    try {
      // First fetch all unread notifications for the user
      const notifications = await this.getAll(userId)
      const unreadNotifications = notifications.filter(n => !n.read_c)

      if (unreadNotifications.length === 0) {
        return []
      }

      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        records: unreadNotifications.map(notif => ({
          Id: notif.Id,
          read_c: true
        }))
      }

      const response = await apperClient.updateRecord(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        toast.error(response.message)
        return []
      }

      if (response.results) {
        const successful = response.results.filter(r => r.success)
        const failed = response.results.filter(r => !r.success)
        
        if (failed.length > 0) {
          console.error(`Failed to mark ${failed.length} notifications as read:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.map(r => r.data)
      }
    } catch (error) {
      console.error("Error marking all notifications as read:", error?.response?.data?.message || error)
      return []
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
          console.error(`Failed to delete ${failed.length} notifications:`, failed)
          failed.forEach(record => {
            if (record.message) toast.error(record.message)
          })
        }
        return successful.length > 0
      }
    } catch (error) {
      console.error("Error deleting notification:", error?.response?.data?.message || error)
      return false
    }
  }

  async getUnreadCount(userId) {
    try {
      const apperClient = getApperClient()
      if (!apperClient) {
        throw new Error('ApperClient not initialized')
      }

      const params = {
        fields: [
          {"field": {"Name": "Id"}}
        ],
        where: [
          {
            "FieldName": "user_id_c",
            "Operator": "EqualTo",
            "Values": [parseInt(userId)]
          },
          {
            "FieldName": "read_c",
            "Operator": "EqualTo",
            "Values": [false]
          }
        ]
      }

      const response = await apperClient.fetchRecords(this.tableName, params)

      if (!response.success) {
        console.error(response.message)
        return 0
      }

      return response.data?.length || 0
    } catch (error) {
      console.error("Error getting unread notification count:", error?.response?.data?.message || error)
      return 0
    }
  }
}

export default new NotificationService()