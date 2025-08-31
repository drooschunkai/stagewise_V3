import { supabase } from '../lib/supabase';

export const subjectService = {
  // Get all active subjects
  async getSubjects(keyStage = null) {
    try {
      let query = supabase?.from('subjects')?.select('*')?.eq('is_active', true)

      if (keyStage) {
        query = query?.contains('key_stages', [keyStage])
      }

      const { data, error } = await query?.order('name')

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, subjects: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch subjects' }
    }
  },

  // Get subject by ID
  async getSubjectById(subjectId) {
    try {
      const { data, error } = await supabase?.from('subjects')?.select('*')?.eq('id', subjectId)?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, subject: data }
    } catch (error) {
      return { success: false, error: 'Failed to fetch subject' }
    }
  },

  // Get topics for a subject
  async getTopicsBySubject(subjectId, keyStage = null) {
    try {
      let query = supabase?.from('topics')?.select('*')?.eq('subject_id', subjectId)?.eq('is_active', true)

      if (keyStage) {
        query = query?.eq('key_stage', keyStage)
      }

      const { data, error } = await query?.order('name')

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, topics: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch topics' }
    }
  },

  // Get all topics for a key stage
  async getTopicsByKeyStage(keyStage) {
    try {
      const { data, error } = await supabase?.from('topics')?.select(`
          *,
          subjects:subject_id(name, code)
        `)?.eq('key_stage', keyStage)?.eq('is_active', true)?.order('name')

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, topics: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch topics by key stage' }
    }
  },

  // Create new subject (admin only)
  async createSubject(subjectData) {
    try {
      const { data, error } = await supabase?.from('subjects')?.insert([{
          name: subjectData?.name,
          code: subjectData?.code,
          description: subjectData?.description || '',
          key_stages: subjectData?.key_stages || []
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, subject: data }
    } catch (error) {
      return { success: false, error: 'Failed to create subject' }
    }
  },

  // Create new topic
  async createTopic(topicData) {
    try {
      const { data, error } = await supabase?.from('topics')?.insert([{
          subject_id: topicData?.subject_id,
          name: topicData?.name,
          description: topicData?.description || '',
          key_stage: topicData?.key_stage,
          curriculum_reference: topicData?.curriculum_reference || ''
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, topic: data }
    } catch (error) {
      return { success: false, error: 'Failed to create topic' }
    }
  },

  // Update subject
  async updateSubject(subjectId, updates) {
    try {
      const { data, error } = await supabase?.from('subjects')?.update(updates)?.eq('id', subjectId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, subject: data }
    } catch (error) {
      return { success: false, error: 'Failed to update subject' }
    }
  },

  // Update topic
  async updateTopic(topicId, updates) {
    try {
      const { data, error } = await supabase?.from('topics')?.update(updates)?.eq('id', topicId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, topic: data }
    } catch (error) {
      return { success: false, error: 'Failed to update topic' }
    }
  },

  // Deactivate subject
  async deactivateSubject(subjectId) {
    try {
      const { data, error } = await supabase?.from('subjects')?.update({ is_active: false })?.eq('id', subjectId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, subject: data }
    } catch (error) {
      return { success: false, error: 'Failed to deactivate subject' }
    }
  }
}