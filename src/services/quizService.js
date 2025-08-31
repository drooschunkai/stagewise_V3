import { supabase } from '../lib/supabase';

export const quizService = {
  // Get all quizzes for current user (teacher's own or student's assigned)
  async getQuizzes(filters = {}) {
    try {
      let query = supabase?.from('quizzes')?.select(`
          *,
          subjects:subject_id(name, code),
          topics:topic_id(name),
          user_profiles:created_by(full_name)
        `)

      // Apply filters
      if (filters?.status) {
        query = query?.eq('status', filters?.status)
      }
      if (filters?.subject_id) {
        query = query?.eq('subject_id', filters?.subject_id)
      }
      if (filters?.key_stage) {
        query = query?.eq('key_stage', filters?.key_stage)
      }

      const { data, error } = await query?.order('created_at', { ascending: false })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, quizzes: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch quizzes' }
    }
  },

  // Get quiz by ID with questions
  async getQuizById(quizId) {
    try {
      const { data: quiz, error: quizError } = await supabase?.from('quizzes')?.select(`
          *,
          subjects:subject_id(name, code),
          topics:topic_id(name),
          user_profiles:created_by(full_name)
        `)?.eq('id', quizId)?.single()

      if (quizError) {
        return { success: false, error: quizError?.message };
      }

      const { data: questions, error: questionsError } = await supabase?.from('quiz_questions')?.select('*')?.eq('quiz_id', quizId)?.order('order_index')

      if (questionsError) {
        return { success: false, error: questionsError?.message };
      }

      return { 
        success: true, 
        quiz: { 
          ...quiz, 
          questions: questions || [] 
        } 
      }
    } catch (error) {
      return { success: false, error: 'Failed to fetch quiz' }
    }
  },

  // Create new quiz
  async createQuiz(quizData) {
    try {
      const { data, error } = await supabase?.from('quizzes')?.insert([{
          title: quizData?.title,
          description: quizData?.description || '',
          subject_id: quizData?.subject_id,
          topic_id: quizData?.topic_id || null,
          key_stage: quizData?.key_stage,
          difficulty_level: quizData?.difficulty_level || 'mixed',
          time_limit_minutes: quizData?.time_limit_minutes || null,
          instructions: quizData?.instructions || '',
          is_homework: quizData?.is_homework || false,
          due_date: quizData?.due_date || null,
          created_by: quizData?.created_by
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, quiz: data }
    } catch (error) {
      return { success: false, error: 'Failed to create quiz' }
    }
  },

  // Update quiz
  async updateQuiz(quizId, updates) {
    try {
      const { data, error } = await supabase?.from('quizzes')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', quizId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, quiz: data }
    } catch (error) {
      return { success: false, error: 'Failed to update quiz' }
    }
  },

  // Delete quiz
  async deleteQuiz(quizId) {
    try {
      const { error } = await supabase?.from('quizzes')?.delete()?.eq('id', quizId)

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true }
    } catch (error) {
      return { success: false, error: 'Failed to delete quiz' }
    }
  },

  // Publish quiz
  async publishQuiz(quizId) {
    try {
      const { data, error } = await supabase?.from('quizzes')?.update({
          status: 'published',
          published_at: new Date()?.toISOString(),
          updated_at: new Date()?.toISOString()
        })?.eq('id', quizId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, quiz: data }
    } catch (error) {
      return { success: false, error: 'Failed to publish quiz' }
    }
  },

  // Add question to quiz
  async addQuestion(questionData) {
    try {
      const { data, error } = await supabase?.from('quiz_questions')?.insert([{
          quiz_id: questionData?.quiz_id,
          question_text: questionData?.question_text,
          question_type: questionData?.question_type,
          points: questionData?.points || 1,
          order_index: questionData?.order_index || 0,
          options: questionData?.options || null,
          correct_answer: questionData?.correct_answer || '',
          explanation: questionData?.explanation || '',
          source: questionData?.source || 'manual',
          difficulty_level: questionData?.difficulty_level || 'mixed',
          curriculum_reference: questionData?.curriculum_reference || ''
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, question: data }
    } catch (error) {
      return { success: false, error: 'Failed to add question' }
    }
  },

  // Update question
  async updateQuestion(questionId, updates) {
    try {
      const { data, error } = await supabase?.from('quiz_questions')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', questionId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, question: data }
    } catch (error) {
      return { success: false, error: 'Failed to update question' }
    }
  },

  // Delete question
  async deleteQuestion(questionId) {
    try {
      const { error } = await supabase?.from('quiz_questions')?.delete()?.eq('id', questionId)

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true }
    } catch (error) {
      return { success: false, error: 'Failed to delete question' }
    }
  },

  // Get quiz submissions for a quiz (teacher view)
  async getQuizSubmissions(quizId) {
    try {
      const { data, error } = await supabase?.from('quiz_submissions')?.select(`
          *,
          user_profiles:student_id(full_name, email)
        `)?.eq('quiz_id', quizId)?.order('submitted_at', { ascending: false })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, submissions: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch quiz submissions' }
    }
  },

  // Get user's submissions (student view)
  async getUserSubmissions(userId) {
    try {
      const { data, error } = await supabase?.from('quiz_submissions')?.select(`
          *,
          quizzes:quiz_id(title, subject_id, subjects:subject_id(name))
        `)?.eq('student_id', userId)?.order('started_at', { ascending: false })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, submissions: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch user submissions' }
    }
  },

  // Start quiz attempt
  async startQuizAttempt(quizId, studentId) {
    try {
      // Check if there's an existing in-progress submission
      const { data: existing } = await supabase?.from('quiz_submissions')?.select('*')?.eq('quiz_id', quizId)?.eq('student_id', studentId)?.eq('status', 'in_progress')?.single()

      if (existing) {
        return { success: true, submission: existing }
      }

      // Get the quiz to set max_score
      const { data: quiz } = await supabase?.from('quizzes')?.select('total_points')?.eq('id', quizId)?.single()

      // Get next attempt number
      const { data: attempts } = await supabase?.from('quiz_submissions')?.select('attempt_number')?.eq('quiz_id', quizId)?.eq('student_id', studentId)?.order('attempt_number', { ascending: false })?.limit(1)

      const nextAttempt = (attempts?.[0]?.attempt_number || 0) + 1

      const { data, error } = await supabase?.from('quiz_submissions')?.insert([{
          quiz_id: quizId,
          student_id: studentId,
          status: 'in_progress',
          max_score: quiz?.total_points || 0,
          attempt_number: nextAttempt,
          started_at: new Date()?.toISOString()
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, submission: data }
    } catch (error) {
      return { success: false, error: 'Failed to start quiz attempt' }
    }
  },

  // Submit quiz response
  async submitQuizResponse(submissionId, questionId, response) {
    try {
      const { data, error } = await supabase?.from('question_responses')?.upsert([{
          submission_id: submissionId,
          question_id: questionId,
          response_text: response?.text || '',
          is_correct: response?.is_correct || false,
          points_earned: response?.points_earned || 0,
          response_time_seconds: response?.time_seconds || null
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, response: data }
    } catch (error) {
      return { success: false, error: 'Failed to submit response' }
    }
  },

  // Complete quiz submission
  async completeQuizSubmission(submissionId, timeSpent) {
    try {
      const { data, error } = await supabase?.from('quiz_submissions')?.update({
          status: 'submitted',
          submitted_at: new Date()?.toISOString(),
          time_taken_seconds: timeSpent
        })?.eq('id', submissionId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, submission: data }
    } catch (error) {
      return { success: false, error: 'Failed to complete submission' }
    }
  }
}