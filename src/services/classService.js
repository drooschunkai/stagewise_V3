import { supabase } from '../lib/supabase';

export const classService = {
  // Get classes for teacher
  async getTeacherClasses(teacherId) {
    try {
      const { data, error } = await supabase?.from('classes')?.select(`
          *,
          class_enrollments(
            id,
            student_id,
            is_active,
            user_profiles:student_id(full_name, email)
          )
        `)?.eq('teacher_id', teacherId)?.eq('is_active', true)?.order('created_at', { ascending: false })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, classes: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch teacher classes' }
    }
  },

  // Get classes for student
  async getStudentClasses(studentId) {
    try {
      const { data, error } = await supabase?.from('class_enrollments')?.select(`
          *,
          classes:class_id(
            *,
            user_profiles:teacher_id(full_name)
          )
        `)?.eq('student_id', studentId)?.eq('is_active', true)?.order('enrolled_at', { ascending: false })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, enrollments: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch student classes' }
    }
  },

  // Get class by ID with students
  async getClassById(classId) {
    try {
      const { data, error } = await supabase?.from('classes')?.select(`
          *,
          user_profiles:teacher_id(full_name, email),
          class_enrollments!inner(
            id,
            enrolled_at,
            is_active,
            user_profiles:student_id(id, full_name, email, key_stage)
          )
        `)?.eq('id', classId)?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, class: data }
    } catch (error) {
      return { success: false, error: 'Failed to fetch class details' }
    }
  },

  // Create new class
  async createClass(classData) {
    try {
      const { data, error } = await supabase?.from('classes')?.insert([{
          name: classData?.name,
          description: classData?.description || '',
          teacher_id: classData?.teacher_id,
          key_stage: classData?.key_stage,
          school_year: classData?.school_year || new Date()?.getFullYear() + '-' + (new Date()?.getFullYear() + 1)
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, class: data }
    } catch (error) {
      return { success: false, error: 'Failed to create class' }
    }
  },

  // Update class
  async updateClass(classId, updates) {
    try {
      const { data, error } = await supabase?.from('classes')?.update({
          ...updates,
          updated_at: new Date()?.toISOString()
        })?.eq('id', classId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, class: data }
    } catch (error) {
      return { success: false, error: 'Failed to update class' }
    }
  },

  // Add student to class
  async addStudentToClass(classId, studentId) {
    try {
      const { data, error } = await supabase?.from('class_enrollments')?.insert([{
          class_id: classId,
          student_id: studentId
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, enrollment: data }
    } catch (error) {
      return { success: false, error: 'Failed to add student to class' }
    }
  },

  // Remove student from class
  async removeStudentFromClass(classId, studentId) {
    try {
      const { data, error } = await supabase?.from('class_enrollments')?.update({ is_active: false })?.eq('class_id', classId)?.eq('student_id', studentId)?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, enrollment: data }
    } catch (error) {
      return { success: false, error: 'Failed to remove student from class' }
    }
  },

  // Get class performance analytics
  async getClassAnalytics(classId) {
    try {
      const { data, error } = await supabase?.from('quiz_submissions')?.select(`
          *,
          user_profiles:student_id(full_name),
          quizzes:quiz_id(title, total_points)
        `)?.eq('quiz_id', classId)?.eq('status', 'submitted')

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, analytics: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch class analytics' }
    }
  },

  // Assign quiz to class
  async assignQuizToClass(quizId, classId, assignedBy, dueDate = null) {
    try {
      const { data, error } = await supabase?.from('quiz_assignments')?.insert([{
          quiz_id: quizId,
          class_id: classId,
          assigned_by: assignedBy,
          due_date: dueDate
        }])?.select()?.single()

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, assignment: data }
    } catch (error) {
      return { success: false, error: 'Failed to assign quiz to class' }
    }
  },

  // Get quiz assignments for class
  async getClassQuizAssignments(classId) {
    try {
      const { data, error } = await supabase?.from('quiz_assignments')?.select(`
          *,
          quizzes:quiz_id(
            *,
            subjects:subject_id(name),
            user_profiles:created_by(full_name)
          ),
          user_profiles:assigned_by(full_name)
        `)?.eq('class_id', classId)?.eq('is_active', true)?.order('assigned_at', { ascending: false })

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, assignments: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch class quiz assignments' }
    }
  },

  // Get available students for class enrollment
  async getAvailableStudents(keyStage) {
    try {
      const { data, error } = await supabase?.from('user_profiles')?.select('id, full_name, email, key_stage')?.eq('role', 'student')?.eq('key_stage', keyStage)?.eq('is_active', true)?.order('full_name')

      if (error) {
        return { success: false, error: error?.message };
      }

      return { success: true, students: data || [] }
    } catch (error) {
      return { success: false, error: 'Failed to fetch available students' }
    }
  }
}