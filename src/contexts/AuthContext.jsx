import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    // Get initial session - Use Promise chain
    supabase?.auth?.getSession()?.then(({ data: { session } }) => {
        if (session?.user) {
          setUser(session?.user)
          fetchUserProfile(session?.user?.id)
        }
        setLoading(false)
      })

    // Listen for auth changes - NEVER ASYNC callback
    const { data: { subscription } } = supabase?.auth?.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setUser(session?.user)
          fetchUserProfile(session?.user?.id)  // Fire-and-forget, NO AWAIT
        } else {
          setUser(null)
          setUserProfile(null)
        }
        setLoading(false)
      }
    )

    return () => subscription?.unsubscribe()
  }, [])

  const fetchUserProfile = (userId) => {
    supabase?.from('user_profiles')?.select('*')?.eq('id', userId)?.single()?.then(({ data, error }) => {
        if (error) {
          setAuthError('Failed to load user profile')
          return
        }
        setUserProfile(data)
      })
  }

  const signIn = async (email, password) => {
    try {
      setAuthError('')
      const { data, error } = await supabase?.auth?.signInWithPassword({
        email,
        password
      })
      
      if (error) {
        setAuthError(error?.message)
        return { success: false, error: error?.message };
      }
      
      return { success: true, user: data?.user };
    } catch (error) {
      const errorMessage = error?.message?.includes('Failed to fetch') || 
                          error?.message?.includes('AuthRetryableFetchError')
        ? 'Cannot connect to authentication service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.' :'Something went wrong. Please try again.'
      
      setAuthError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const signUp = async (email, password, userData = {}) => {
    try {
      setAuthError('')
      const { data, error } = await supabase?.auth?.signUp({
        email,
        password,
        options: {
          data: {
            full_name: userData?.full_name || email?.split('@')?.[0],
            role: userData?.role || 'student'
          }
        }
      })
      
      if (error) {
        setAuthError(error?.message)
        return { success: false, error: error?.message };
      }
      
      return { success: true, user: data?.user };
    } catch (error) {
      const errorMessage = error?.message?.includes('Failed to fetch') || 
                          error?.message?.includes('AuthRetryableFetchError')
        ? 'Cannot connect to authentication service. Your Supabase project may be paused or inactive. Please check your Supabase dashboard and resume your project if needed.' :'Something went wrong. Please try again.'
      
      setAuthError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const signOut = async () => {
    try {
      setAuthError('')
      const { error } = await supabase?.auth?.signOut()
      
      if (error) {
        setAuthError(error?.message)
        return { success: false, error: error?.message };
      }
      
      setUser(null)
      setUserProfile(null)
      return { success: true }
    } catch (error) {
      const errorMessage = 'Something went wrong during sign out. Please try again.'
      setAuthError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const updateProfile = async (updates) => {
    try {
      setAuthError('')
      if (!user) {
        throw new Error('No user logged in')
      }

      const { data, error } = await supabase?.from('user_profiles')?.update(updates)?.eq('id', user?.id)?.select()?.single()

      if (error) {
        setAuthError(error?.message)
        return { success: false, error: error?.message };
      }

      setUserProfile(data)
      return { success: true, profile: data }
    } catch (error) {
      const errorMessage = error?.message || 'Failed to update profile'
      setAuthError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const clearError = () => setAuthError('')

  const value = {
    user,
    userProfile,
    loading,
    authError,
    signIn,
    signUp,
    signOut,
    updateProfile,
    clearError,
    isAuthenticated: !!user,
    isStudent: userProfile?.role === 'student',
    isTeacher: userProfile?.role === 'teacher',
    isAdmin: userProfile?.role === 'admin'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}