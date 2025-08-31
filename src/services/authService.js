import { supabase } from '../lib/supabase';

export const authService = {
  // Get current session
  async getSession() {
    try {
      const { data: { session }, error } = await supabase?.auth?.getSession()
      if (error) {
        return { success: false, error: error?.message };
      }
      return { success: true, session }
    } catch (error) {
      return { success: false, error: 'Failed to get session' }
    }
  },

  // Get user profile
  async getUserProfile(userId) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.select('*')?.eq('id', userId)?.single()

      if (error) {
        return { success: false, error: error?.message };
      }
      return { success: true, profile: data }
    } catch (error) {
      return { success: false, error: 'Failed to fetch user profile' }
    }
  },

  // Sign in with email and password
  async signIn(email, password) {
    try {
      const { data, error } = await supabase?.auth?.signInWithPassword({
        email,
        password
      })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, user: data?.user };
    } catch (error) {
      const errorMessage = error?.message?.includes('Failed to fetch') || 
                          error?.message?.includes('AuthRetryableFetchError')
        ? 'Cannot connect to authentication service. Your Supabase project may be paused or inactive.' :'Authentication failed. Please try again.'
      
      return { success: false, error: errorMessage }
    }
  },

  // Sign up new user
  async signUp(email, password, userData = {}) {
    try {
      const { data, error } = await supabase?.auth?.signUp({
        email,
        password,
        options: {
          data: {
            full_name: userData?.full_name || email?.split('@')?.[0],
            role: userData?.role || 'student',
            key_stage: userData?.key_stage || 'ks3',
            school_name: userData?.school_name || ''
          }
        }
      })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, user: data?.user };
    } catch (error) {
      const errorMessage = error?.message?.includes('Failed to fetch') || 
                          error?.message?.includes('AuthRetryableFetchError')
        ? 'Cannot connect to authentication service. Your Supabase project may be paused or inactive.' :'Registration failed. Please try again.'
      
      return { success: false, error: errorMessage }
    }
  },

  // Sign out
  async signOut() {
    try {
      const { error } = await supabase?.auth?.signOut()
      if (error) {
        return { success: false, error: error?.message };
      }
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Sign out failed. Please try again.' }
    }
  },

  // Update user profile
  async updateProfile(userId, updates) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', userId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, profile: data }
    } catch (error) {
      return { success: false, error: 'Failed to update profile' }
    }
  },

  // Check if email exists
  async checkEmailExists(email) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.select('email')?.eq('email', email)?.single()

      if (error && error?.code !== 'PGRST116') { // PGRST116 = no rows returned
        return { success: false, error: error?.message };
      }

      return { success: true, exists: !!data }
    } catch (error) {
      return { success: false, error: 'Failed to check email' }
    }
  }
}