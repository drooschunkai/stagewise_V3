import { supabase } from '../lib/supabase';

export const analyticsService = {
  // Get student performance overview
  async getStudentPerformance(studentId) {
    try {
      const { data, error } = await supabase?.from('quiz_submissions')?.select(`
          *,
          quizzes:quiz_id(
            title,
            subject_id,
            subjects:subject_id(name, code)
          )
        `)?.eq('student_id', studentId)?.eq('status', 'submitted')?.order('submitted_at', { ascending: false })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, submissions: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch student performance' }
    }
  },

  // Get learning analytics for student
  async getStudentLearningAnalytics(studentId, subjectId = null) {
    try {
      let query = supabase?.from('learning_analytics')?.select(`
          *,
          subjects:subject_id(name, code),
          topics:topic_id(name)
        `)?.eq('student_id', studentId)

      if (subjectId) {
        query = query?.eq('subject_id', subjectId)
      }

      const { data, error } = await query?.order('recorded_at', { ascending: false })?.limit(50)

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, analytics: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch learning analytics' }
    }
  },

  // Get class performance summary
  async getClassPerformanceSummary(classId) {
    try {
      // Get class details and students
      const { data: classData, error: classError } = await supabase?.from('classes')?.select(`
          *,
          class_enrollments!inner(
            user_profiles:student_id(id, full_name)
          )
        `)?.eq('id', classId)?.single()

      if (classError) {
        return { success: false, error: classError?.message };
      }

      // Get quiz assignments for this class
      const { data: assignments, error: assignmentsError } = await supabase?.from('quiz_assignments')?.select(`
          quiz_id,
          quizzes:quiz_id(
            id,
            title,
            total_points,
            quiz_submissions(
              student_id,
              status,
              score,
              percentage,
              submitted_at
            )
          )
        `)?.eq('class_id', classId)?.eq('is_active', true)

      if (assignmentsError) {
        return { success: false, error: assignmentsError?.message };
      }

      return { 
        success: true, 
        classData, 
        assignments: assignments || [] 
      }
    } catch (error) {
      return { success: false, error: 'Failed to fetch class performance summary' }
    }
  },

  // Get teacher dashboard statistics
  async getTeacherDashboardStats(teacherId) {
    try {
      // Get total classes
      const { data: classes, error: classesError } = await supabase?.from('classes')?.select('id')?.eq('teacher_id', teacherId)?.eq('is_active', true)

      if (classesError) {
        return { success: false, error: classesError?.message };
      }

      // Get total students across all classes
      const classIds = classes?.map(c => c?.id) || []
      const { data: enrollments, error: enrollmentsError } = await supabase?.from('class_enrollments')?.select('student_id')?.in('class_id', classIds)?.eq('is_active', true)

      if (enrollmentsError) {
        return { success: false, error: enrollmentsError?.message };
      }

      // Get quiz statistics
      const { data: quizzes, error: quizzesError } = await supabase?.from('quizzes')?.select('id, status')?.eq('created_by', teacherId)

      if (quizzesError) {
        return { success: false, error: quizzesError?.message };
      }

      // Get recent submissions
      const quizIds = quizzes?.map(q => q?.id) || []
      const { data: recentSubmissions, error: submissionsError } = await supabase?.from('quiz_submissions')?.select(`
          *,
          user_profiles:student_id(full_name),
          quizzes:quiz_id(title)
        `)?.in('quiz_id', quizIds)?.eq('status', 'submitted')?.order('submitted_at', { ascending: false })?.limit(10)

      if (submissionsError) {
        return { success: false, error: submissionsError?.message };
      }

      const stats = {
        totalClasses: classes?.length || 0,
        totalStudents: new Set(enrollments?.map(e => e.student_id) || [])?.size,
        totalQuizzes: quizzes?.length || 0,
        publishedQuizzes: quizzes?.filter(q => q?.status === 'published')?.length || 0,
        draftQuizzes: quizzes?.filter(q => q?.status === 'draft')?.length || 0,
        recentSubmissions: recentSubmissions || []
      }

      return { success: true, stats }
    } catch (error) {
      return { success: false, error: 'Failed to fetch teacher dashboard statistics' }
    }
  },

  // Get student dashboard statistics
  async getStudentDashboardStats(studentId) {
    try {
      // Get student's classes
      const { data: enrollments, error: enrollmentsError } = await supabase?.from('class_enrollments')?.select(`
          class_id,
          classes:class_id(name, teacher_id)
        `)?.eq('student_id', studentId)?.eq('is_active', true)

      if (enrollmentsError) {
        return { success: false, error: enrollmentsError?.message };
      }

      // Get assigned quizzes
      const classIds = enrollments?.map(e => e?.class_id) || []
      const { data: assignments, error: assignmentsError } = await supabase?.from('quiz_assignments')?.select(`
          quiz_id,
          due_date,
          quizzes:quiz_id(
            id,
            title,
            subjects:subject_id(name)
          )
        `)?.in('class_id', classIds)?.eq('is_active', true)

      if (assignmentsError) {
        return { success: false, error: assignmentsError?.message };
      }

      // Get student submissions
      const { data: submissions, error: submissionsError } = await supabase?.from('quiz_submissions')?.select(`
          *,
          quizzes:quiz_id(
            title,
            subjects:subject_id(name)
          )
        `)?.eq('student_id', studentId)?.order('started_at', { ascending: false })?.limit(10)

      if (submissionsError) {
        return { success: false, error: submissionsError?.message };
      }

      const assignedQuizIds = new Set(assignments?.map(a => a.quiz_id) || [])
      const completedQuizIds = new Set(
        submissions?.filter(s => s.status === 'submitted')?.map(s => s.quiz_id) || []
      )

      const stats = {
        totalClasses: enrollments?.length || 0,
        assignedQuizzes: assignedQuizIds?.size,
        completedQuizzes: completedQuizIds?.size,
        pendingQuizzes: assignedQuizIds?.size - completedQuizIds?.size,
        recentSubmissions: submissions || [],
        upcomingQuizzes: assignments?.filter(a => 
          a?.due_date && new Date(a.due_date) > new Date() && !completedQuizIds?.has(a?.quiz_id)
        ) || []
      }

      return { success: true, stats }
    } catch (error) {
      return { success: false, error: 'Failed to fetch student dashboard statistics' }
    }
  },

  // Record learning analytics
  async recordLearningAnalytics(analyticsData) {
    try {
      const { data, error } = await supabase?.from('learning_analytics')?.insert([{
          student_id: analyticsData?.student_id,
          subject_id: analyticsData?.subject_id,
          topic_id: analyticsData?.topic_id || null,
          quiz_id: analyticsData?.quiz_id || null,
          performance_score: analyticsData?.performance_score,
          time_spent_seconds: analyticsData?.time_spent_seconds || null,
          questions_attempted: analyticsData?.questions_attempted || 0,
          questions_correct: analyticsData?.questions_correct || 0,
          strengths: analyticsData?.strengths || [],
          weaknesses: analyticsData?.weaknesses || [],
          recommendations: analyticsData?.recommendations || []
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, analytics: data }
    } catch (error) {
      return { success: false, error: 'Failed to record learning analytics' }
    }
  },

  // Get subject performance trends
  async getSubjectPerformanceTrends(studentId, subjectId, months = 6) {
    try {
      const startDate = new Date()
      startDate?.setMonth(startDate?.getMonth() - months)

      const { data, error } = await supabase?.from('quiz_submissions')?.select(`
          submitted_at,
          percentage,
          quizzes:quiz_id(
            subject_id,
            subjects:subject_id(name)
          )
        `)?.eq('student_id', studentId)?.eq('quizzes.subject_id', subjectId)?.eq('status', 'submitted')?.gte('submitted_at', startDate?.toISOString())?.order('submitted_at')

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, trends: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch performance trends' }
    }
  },

  // Get admin dashboard statistics
  async getAdminDashboardStats() {
    try {
      // Get total users by role
      const { data: users, error: usersError } = await supabase?.from('user_profiles')?.select('role, is_active')?.eq('is_active', true)

      if (usersError) {
        return { success: false, error: usersError?.message };
      }

      // Get quiz statistics
      const { data: quizzes, error: quizzesError } = await supabase?.from('quizzes')?.select('status, created_at')

      if (quizzesError) {
        return { success: false, error: quizzesError?.message };
      }

      // Get submission statistics
      const { data: submissions, error: submissionsError } = await supabase?.from('quiz_submissions')?.select('status, submitted_at')

      if (submissionsError) {
        return { success: false, error: submissionsError?.message };
      }

      const usersByRole = users?.reduce((acc, user) => {
        acc[user.role] = (acc?.[user?.role] || 0) + 1
        return acc
      }, {}) || {}

      const quizzesByStatus = quizzes?.reduce((acc, quiz) => {
        acc[quiz.status] = (acc?.[quiz?.status] || 0) + 1
        return acc
      }, {}) || {}

      const stats = {
        totalUsers: users?.length || 0,
        students: usersByRole?.student || 0,
        teachers: usersByRole?.teacher || 0,
        admins: usersByRole?.admin || 0,
        totalQuizzes: quizzes?.length || 0,
        publishedQuizzes: quizzesByStatus?.published || 0,
        draftQuizzes: quizzesByStatus?.draft || 0,
        totalSubmissions: submissions?.filter(s => s?.status === 'submitted')?.length || 0,
        inProgressSubmissions: submissions?.filter(s => s?.status === 'in_progress')?.length || 0
      }

      return { success: true, stats }
    } catch (error) {
      return { success: false, error: 'Failed to fetch admin dashboard statistics' }
    }
  }
}