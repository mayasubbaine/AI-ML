import React from 'react'
import { AlertTriangle, Database, Wifi } from 'lucide-react'
import { useServerStatus } from '../../hooks/useServerStatus'

const StatusBanner = () => {
  const { server, database, loading } = useServerStatus()

  if (loading) return null

  const showBanner = server === 'disconnected' || database === 'disconnected'

  if (!showBanner) return null

  return (
    <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3 flex-shrink-0" />
          <div className="text-sm text-yellow-800">
            {server === 'disconnected' && (
              <span className="flex items-center">
                <Wifi className="h-4 w-4 mr-1" />
                Server is disconnected. Some features may not work.
              </span>
            )}
            {server === 'running' && database === 'disconnected' && (
              <span className="flex items-center">
                <Database className="h-4 w-4 mr-1" />
                Database is offline. Authentication and data features are unavailable.
                <span className="ml-2 text-xs bg-yellow-200 px-2 py-1 rounded">
                  Demo mode
                </span>
              </span>
            )}
          </div>
        </div>
        <div className="text-xs text-yellow-600">
          {server === 'running' && database === 'disconnected' && (
            <span>Install MongoDB to enable full functionality</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default StatusBanner