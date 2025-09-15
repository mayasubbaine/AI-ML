import React, { createContext, useContext, useReducer, useEffect } from 'react'
import api from '../utils/api'

const AuthContext = createContext()

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  isLoading: true,
  error: null
}

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      localStorage.setItem('token', action.payload.token)
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null
      }
    case 'LOAD_USER_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null
      }
    case 'AUTH_ERROR':
    case 'LOGIN_FAIL':
    case 'REGISTER_FAIL':
    case 'LOGOUT':
      localStorage.removeItem('token')
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload
      }
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Load user on app start
  useEffect(() => {
    if (state.token) {
      loadUser()
    } else {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  // Load user from token
  const loadUser = async () => {
    try {
      const response = await api.auth.me()
      dispatch({
        type: 'LOAD_USER_SUCCESS',
        payload: response.data.user
      })
    } catch (error) {
      console.warn('Failed to load user:', error.message)
      // Don't show error for initial load failures
      dispatch({
        type: 'AUTH_ERROR',
        payload: null // Don't set error message for initial load
      })
    }
  }

  // Login user
  const login = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'CLEAR_ERROR' }) // Clear any previous errors
      
      const response = await api.auth.login(email, password)
      
      if (response.data.success) {
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: response.data.user,
            token: response.data.token
          }
        })
        return { success: true, message: response.data.message }
      } else {
        throw new Error(response.data.message || 'Login failed')
      }
    } catch (error) {
      console.error('Login error:', error)
      let message = 'Login failed'
      
      // Simplified error handling for mock API
      message = error.message || 'An unexpected error occurred. Please try again.'
      
      dispatch({
        type: 'LOGIN_FAIL',
        payload: message
      })
      return { success: false, message }
    }
  }

  // Register user
  const register = async (username, email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'CLEAR_ERROR' }) // Clear any previous errors
      
      const response = await api.auth.register(username, email, password)
      
      if (response.data.success) {
        dispatch({
          type: 'REGISTER_SUCCESS',
          payload: {
            user: response.data.user,
            token: response.data.token
          }
        })
        return { success: true, message: response.data.message }
      } else {
        throw new Error(response.data.message || 'Registration failed')
      }
    } catch (error) {
      console.error('Registration error:', error)
      let message = 'Registration failed'
      
      // Simplified error handling for mock API
      message = error.message || 'An unexpected error occurred. Please try again.'
      
      dispatch({
        type: 'REGISTER_FAIL',
        payload: message
      })
      return { success: false, message }
    }
  }

  // Logout user
  const logout = () => {
    dispatch({ type: 'LOGOUT' })
  }

  // Clear errors
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const value = {
    ...state,
    login,
    register,
    logout,
    clearError,
    loadUser
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext