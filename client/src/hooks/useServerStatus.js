import { useState, useEffect } from 'react'
import api from '../utils/api'

export const useServerStatus = () => {
  const [status, setStatus] = useState({
    server: 'unknown',
    database: 'unknown',
    loading: true
  })

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await api.health()
        setStatus({
          server: response.data.services?.server || 'running',
          database: response.data.services?.database || 'running',
          loading: false
        })
      } catch (error) {
        console.warn('Server status check failed:', error.message)
        setStatus({
          server: 'disconnected',
          database: 'unknown',
          loading: false
        })
      }
    }

    checkStatus()
    // Check status every 30 seconds
    const interval = setInterval(checkStatus, 30000)
    
    return () => clearInterval(interval)
  }, [])

  return status
}