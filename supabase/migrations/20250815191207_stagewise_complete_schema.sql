-- StageWise Educational Quiz Platform - Complete Schema
-- Integration Type: Fresh project with complete authentication and quiz management system
-- Dependencies: None (fresh schema)

-- 1. Extensions & Types
CREATE TYPE public.user_role AS ENUM ('student', 'teacher', 'admin');
CREATE TYPE public.quiz_question_type AS ENUM ('multiple_choice', 'short_answer', 'true_false', 'drag_and_drop');
CREATE TYPE public.quiz_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE public.difficulty_level AS ENUM ('foundation', 'higher', 'mixed');
CREATE TYPE public.key_stage AS ENUM ('ks1', 'ks2', 'ks3', 'ks4');
CREATE TYPE public.submission_status AS ENUM ('in_progress', 'submitted', 'graded');
CREATE TYPE public.question_source AS ENUM ('manual', 'ai_generated', 'bulk_upload');

-- 2. Core Tables
-- User profiles (intermediary table for PostgREST compatibility)
CREATE TABLE public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    role public.user_role DEFAULT 'student'::public.user_role,
    key_stage public.key_stage,
    school_name TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Subjects in UK National Curriculum
CREATE TABLE public.subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    code TEXT NOT NULL UNIQUE, -- e.g., 'ENG', 'MATH', 'SCI'
    description TEXT,
    key_stages public.key_stage[] NOT NULL DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Topics within subjects
CREATE TABLE public.topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    key_stage public.key_stage NOT NULL,
    curriculum_reference TEXT, -- National Curriculum reference
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(subject_id, name, key_stage)
);

-- Quiz templates/assignments
CREATE TABLE public.quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES public.topics(id) ON DELETE SET NULL,
    created_by UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    key_stage public.key_stage NOT NULL,
    difficulty_level public.difficulty_level DEFAULT 'mixed'::public.difficulty_level,
    status public.quiz_status DEFAULT 'draft'::public.quiz_status,
    time_limit_minutes INTEGER CHECK (time_limit_minutes > 0),
    total_questions INTEGER DEFAULT 0,
    total_points INTEGER DEFAULT 0,
    instructions TEXT,
    is_homework BOOLEAN DEFAULT false,
    due_date TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Individual quiz questions
CREATE TABLE public.quiz_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type public.quiz_question_type NOT NULL,
    points INTEGER NOT NULL DEFAULT 1 CHECK (points > 0),
    order_index INTEGER NOT NULL DEFAULT 0,
    options JSONB, -- For multiple choice: [{"text": "Option A", "is_correct": false}]
    correct_answer TEXT, -- For short answer, true/false
    explanation TEXT,
    source public.question_source DEFAULT 'manual'::public.question_source,
    difficulty_level public.difficulty_level DEFAULT 'mixed'::public.difficulty_level,
    curriculum_reference TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(quiz_id, order_index)
);

-- Classes/Groups management
CREATE TABLE public.classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    teacher_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    key_stage public.key_stage NOT NULL,
    school_year TEXT, -- e.g., "2024-2025"
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Class enrollments (students in classes)
CREATE TABLE public.class_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    UNIQUE(class_id, student_id)
);

-- Quiz assignments to classes
CREATE TABLE public.quiz_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
    class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
    assigned_by UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    due_date TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    UNIQUE(quiz_id, class_id)
);

-- Quiz submissions/attempts by students
CREATE TABLE public.quiz_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    status public.submission_status DEFAULT 'in_progress'::public.submission_status,
    started_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    submitted_at TIMESTAMPTZ,
    score INTEGER DEFAULT 0,
    max_score INTEGER DEFAULT 0,
    percentage DECIMAL(5,2),
    time_taken_seconds INTEGER,
    attempt_number INTEGER DEFAULT 1,
    feedback TEXT,
    UNIQUE(quiz_id, student_id, attempt_number)
);

-- Individual question responses
CREATE TABLE public.question_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    submission_id UUID NOT NULL REFERENCES public.quiz_submissions(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
    response_text TEXT,
    is_correct BOOLEAN,
    points_earned INTEGER DEFAULT 0,
    response_time_seconds INTEGER,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(submission_id, question_id)
);

-- Analytics tracking
CREATE TABLE public.learning_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES public.topics(id) ON DELETE SET NULL,
    quiz_id UUID REFERENCES public.quizzes(id) ON DELETE SET NULL,
    performance_score DECIMAL(5,2), -- Percentage
    time_spent_seconds INTEGER,
    questions_attempted INTEGER,
    questions_correct INTEGER,
    strengths TEXT[], -- Array of topic strengths
    weaknesses TEXT[], -- Array of areas needing improvement
    recommendations TEXT[],
    recorded_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Essential Indexes
CREATE INDEX idx_user_profiles_role ON public.user_profiles(role);
CREATE INDEX idx_user_profiles_key_stage ON public.user_profiles(key_stage);
CREATE INDEX idx_subjects_code ON public.subjects(code);
CREATE INDEX idx_topics_subject_id ON public.topics(subject_id);
CREATE INDEX idx_topics_key_stage ON public.topics(key_stage);
CREATE INDEX idx_quizzes_created_by ON public.quizzes(created_by);
CREATE INDEX idx_quizzes_subject_id ON public.quizzes(subject_id);
CREATE INDEX idx_quizzes_status ON public.quizzes(status);
CREATE INDEX idx_quiz_questions_quiz_id ON public.quiz_questions(quiz_id);
CREATE INDEX idx_quiz_questions_order ON public.quiz_questions(quiz_id, order_index);
CREATE INDEX idx_classes_teacher_id ON public.classes(teacher_id);
CREATE INDEX idx_class_enrollments_class_id ON public.class_enrollments(class_id);
CREATE INDEX idx_class_enrollments_student_id ON public.class_enrollments(student_id);
CREATE INDEX idx_quiz_assignments_quiz_id ON public.quiz_assignments(quiz_id);
CREATE INDEX idx_quiz_assignments_class_id ON public.quiz_assignments(class_id);
CREATE INDEX idx_quiz_submissions_quiz_id ON public.quiz_submissions(quiz_id);
CREATE INDEX idx_quiz_submissions_student_id ON public.quiz_submissions(student_id);
CREATE INDEX idx_question_responses_submission_id ON public.question_responses(submission_id);
CREATE INDEX idx_learning_analytics_student_id ON public.learning_analytics(student_id);

-- 4. Functions (MUST BE BEFORE RLS POLICIES)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'student')::public.user_role
  );
  RETURN NEW;
END;
$$;

-- Function to update quiz totals
CREATE OR REPLACE FUNCTION public.update_quiz_totals()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE public.quizzes
  SET 
    total_questions = (
      SELECT COUNT(*) FROM public.quiz_questions WHERE quiz_id = NEW.quiz_id
    ),
    total_points = (
      SELECT COALESCE(SUM(points), 0) FROM public.quiz_questions WHERE quiz_id = NEW.quiz_id
    ),
    updated_at = CURRENT_TIMESTAMP
  WHERE id = NEW.quiz_id;
  RETURN NEW;
END;
$$;

-- Function to calculate submission percentage
CREATE OR REPLACE FUNCTION public.update_submission_score()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE public.quiz_submissions
  SET 
    score = (
      SELECT COALESCE(SUM(points_earned), 0) 
      FROM public.question_responses 
      WHERE submission_id = NEW.submission_id
    ),
    percentage = CASE 
      WHEN max_score > 0 THEN 
        ROUND((SELECT COALESCE(SUM(points_earned), 0) 
               FROM public.question_responses 
               WHERE submission_id = NEW.submission_id) * 100.0 / max_score, 2)
      ELSE 0
    END
  WHERE id = NEW.submission_id;
  RETURN NEW;
END;
$$;

-- 5. Triggers
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TRIGGER on_question_insert_or_update
  AFTER INSERT OR UPDATE ON public.quiz_questions
  FOR EACH ROW EXECUTE FUNCTION public.update_quiz_totals();

CREATE TRIGGER on_question_delete
  AFTER DELETE ON public.quiz_questions
  FOR EACH ROW EXECUTE FUNCTION public.update_quiz_totals();

CREATE TRIGGER on_response_insert_or_update
  AFTER INSERT OR UPDATE ON public.question_responses
  FOR EACH ROW EXECUTE FUNCTION public.update_submission_score();

-- 6. Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_analytics ENABLE ROW LEVEL SECURITY;

-- 7. RLS Policies

-- Pattern 1: Core user table (user_profiles) - Simple only, no functions
CREATE POLICY "users_manage_own_user_profiles"
ON public.user_profiles
FOR ALL
TO authenticated
USING (id = auth.uid())
WITH CHECK (id = auth.uid());

-- Pattern 4: Public read for subjects and topics (curriculum data)
CREATE POLICY "public_can_read_subjects"
ON public.subjects
FOR SELECT
TO public
USING (is_active = true);

CREATE POLICY "admin_manage_subjects"
ON public.subjects
FOR ALL
TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_profiles up
  WHERE up.id = auth.uid() AND up.role = 'admin'
))
WITH CHECK (EXISTS (
  SELECT 1 FROM public.user_profiles up
  WHERE up.id = auth.uid() AND up.role = 'admin'
));

CREATE POLICY "public_can_read_topics"
ON public.topics
FOR SELECT
TO public
USING (is_active = true);

CREATE POLICY "teachers_and_admins_manage_topics"
ON public.topics
FOR ALL
TO authenticated
USING (EXISTS (
  SELECT 1 FROM public.user_profiles up
  WHERE up.id = auth.uid() AND up.role IN ('teacher', 'admin')
))
WITH CHECK (EXISTS (
  SELECT 1 FROM public.user_profiles up
  WHERE up.id = auth.uid() AND up.role IN ('teacher', 'admin')
));

-- Pattern 2: Simple user ownership for quizzes
CREATE POLICY "teachers_manage_own_quizzes"
ON public.quizzes
FOR ALL
TO authenticated
USING (created_by = auth.uid())
WITH CHECK (created_by = auth.uid());

-- Students can read published quizzes
CREATE POLICY "students_can_read_published_quizzes"
ON public.quizzes
FOR SELECT
TO authenticated
USING (
  status = 'published' AND
  EXISTS (
    SELECT 1 FROM public.user_profiles up
    WHERE up.id = auth.uid() AND up.role = 'student'
  )
);

-- Quiz questions follow quiz access
CREATE POLICY "users_access_quiz_questions_via_quiz"
ON public.quiz_questions
FOR SELECT
TO authenticated
USING (
  quiz_id IN (
    SELECT id FROM public.quizzes
    WHERE (created_by = auth.uid()) 
    OR (status = 'published' AND EXISTS (
      SELECT 1 FROM public.user_profiles up
      WHERE up.id = auth.uid() AND up.role = 'student'
    ))
  )
);

CREATE POLICY "teachers_manage_own_quiz_questions"
ON public.quiz_questions
FOR ALL
TO authenticated
USING (
  quiz_id IN (
    SELECT id FROM public.quizzes
    WHERE created_by = auth.uid()
  )
)
WITH CHECK (
  quiz_id IN (
    SELECT id FROM public.quizzes
    WHERE created_by = auth.uid()
  )
);

-- Pattern 2: Simple ownership for classes
CREATE POLICY "teachers_manage_own_classes"
ON public.classes
FOR ALL
TO authenticated
USING (teacher_id = auth.uid())
WITH CHECK (teacher_id = auth.uid());

-- Students can read classes they are enrolled in
CREATE POLICY "students_read_enrolled_classes"
ON public.classes
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.class_enrollments ce
    WHERE ce.class_id = id AND ce.student_id = auth.uid() AND ce.is_active = true
  )
);

-- Class enrollments
CREATE POLICY "teachers_manage_class_enrollments"
ON public.class_enrollments
FOR ALL
TO authenticated
USING (
  class_id IN (
    SELECT id FROM public.classes
    WHERE teacher_id = auth.uid()
  )
)
WITH CHECK (
  class_id IN (
    SELECT id FROM public.classes
    WHERE teacher_id = auth.uid()
  )
);

CREATE POLICY "students_read_own_enrollments"
ON public.class_enrollments
FOR SELECT
TO authenticated
USING (student_id = auth.uid());

-- Quiz assignments
CREATE POLICY "teachers_manage_quiz_assignments"
ON public.quiz_assignments
FOR ALL
TO authenticated
USING (assigned_by = auth.uid())
WITH CHECK (assigned_by = auth.uid());

CREATE POLICY "students_read_quiz_assignments"
ON public.quiz_assignments
FOR SELECT
TO authenticated
USING (
  class_id IN (
    SELECT ce.class_id FROM public.class_enrollments ce
    WHERE ce.student_id = auth.uid() AND ce.is_active = true
  )
);

-- Pattern 2: Simple ownership for quiz submissions
CREATE POLICY "students_manage_own_submissions"
ON public.quiz_submissions
FOR ALL
TO authenticated
USING (student_id = auth.uid())
WITH CHECK (student_id = auth.uid());

-- Teachers can read submissions for their quizzes
CREATE POLICY "teachers_read_quiz_submissions"
ON public.quiz_submissions
FOR SELECT
TO authenticated
USING (
  quiz_id IN (
    SELECT id FROM public.quizzes
    WHERE created_by = auth.uid()
  )
);

-- Question responses follow submission access
CREATE POLICY "users_manage_question_responses_via_submission"
ON public.question_responses
FOR ALL
TO authenticated
USING (
  submission_id IN (
    SELECT id FROM public.quiz_submissions
    WHERE student_id = auth.uid()
  )
)
WITH CHECK (
  submission_id IN (
    SELECT id FROM public.quiz_submissions
    WHERE student_id = auth.uid()
  )
);

CREATE POLICY "teachers_read_question_responses"
ON public.question_responses
FOR SELECT
TO authenticated
USING (
  submission_id IN (
    SELECT qs.id FROM public.quiz_submissions qs
    JOIN public.quizzes q ON qs.quiz_id = q.id
    WHERE q.created_by = auth.uid()
  )
);

-- Pattern 2: Simple ownership for analytics
CREATE POLICY "students_read_own_analytics"
ON public.learning_analytics
FOR SELECT
TO authenticated
USING (student_id = auth.uid());

CREATE POLICY "teachers_read_student_analytics"
ON public.learning_analytics
FOR SELECT
TO authenticated
USING (
  student_id IN (
    SELECT ce.student_id FROM public.class_enrollments ce
    JOIN public.classes c ON ce.class_id = c.id
    WHERE c.teacher_id = auth.uid() AND ce.is_active = true
  )
);

-- System can insert analytics
CREATE POLICY "system_insert_analytics"
ON public.learning_analytics
FOR INSERT
TO authenticated
WITH CHECK (true);

-- 8. Sample UK National Curriculum Data
DO $$
DECLARE
    english_id UUID := gen_random_uuid();
    maths_id UUID := gen_random_uuid();
    science_id UUID := gen_random_uuid();
    history_id UUID := gen_random_uuid();
    geography_id UUID := gen_random_uuid();
    admin_uuid UUID := gen_random_uuid();
    teacher_uuid UUID := gen_random_uuid();
    student_uuid UUID := gen_random_uuid();
    class_uuid UUID := gen_random_uuid();
    quiz_uuid UUID := gen_random_uuid();
    question1_uuid UUID := gen_random_uuid();
    question2_uuid UUID := gen_random_uuid();
BEGIN
    -- Create auth users with required fields matching demo credentials
    INSERT INTO auth.users (
        id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
        created_at, updated_at, raw_user_meta_data, raw_app_meta_data,
        is_sso_user, is_anonymous, confirmation_token, confirmation_sent_at,
        recovery_token, recovery_sent_at, email_change_token_new, email_change,
        email_change_sent_at, email_change_token_current, email_change_confirm_status,
        reauthentication_token, reauthentication_sent_at, phone, phone_change,
        phone_change_token, phone_change_sent_at
    ) VALUES
        (admin_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'admin@stagewise.co.uk', crypt('admin123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Administrator User", "role": "admin"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (teacher_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'teacher@stagewise.co.uk', crypt('teacher123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Teacher User", "role": "teacher"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null),
        (student_uuid, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
         'student@stagewise.co.uk', crypt('student123', gen_salt('bf', 10)), now(), now(), now(),
         '{"full_name": "Student User", "role": "student"}'::jsonb, '{"provider": "email", "providers": ["email"]}'::jsonb,
         false, false, '', null, '', null, '', '', null, '', 0, '', null, null, '', '', null);

    -- Create UK National Curriculum subjects
    INSERT INTO public.subjects (id, name, code, description, key_stages) VALUES
        (english_id, 'English', 'ENG', 'English Language and Literature', ARRAY['ks1', 'ks2', 'ks3', 'ks4']::public.key_stage[]),
        (maths_id, 'Mathematics', 'MATH', 'Mathematics including Number, Algebra, Geometry', ARRAY['ks1', 'ks2', 'ks3', 'ks4']::public.key_stage[]),
        (science_id, 'Science', 'SCI', 'Biology, Chemistry, Physics', ARRAY['ks1', 'ks2', 'ks3', 'ks4']::public.key_stage[]),
        (history_id, 'History', 'HIST', 'British and World History', ARRAY['ks1', 'ks2', 'ks3', 'ks4']::public.key_stage[]),
        (geography_id, 'Geography', 'GEO', 'Physical and Human Geography', ARRAY['ks1', 'ks2', 'ks3', 'ks4']::public.key_stage[]);

    -- Create sample topics
    INSERT INTO public.topics (subject_id, name, description, key_stage, curriculum_reference) VALUES
        (english_id, 'Reading Comprehension', 'Understanding and interpreting texts', 'ks3', 'ENG-KS3-RC1'),
        (english_id, 'Creative Writing', 'Narrative and descriptive writing skills', 'ks3', 'ENG-KS3-CW1'),
        (maths_id, 'Fractions', 'Understanding and calculating with fractions', 'ks3', 'MATH-KS3-FR1'),
        (maths_id, 'Algebra', 'Working with algebraic expressions', 'ks3', 'MATH-KS3-ALG1'),
        (science_id, 'Forces and Motion', 'Understanding physics of movement', 'ks3', 'SCI-KS3-PHY1');

    -- Create sample class
    INSERT INTO public.classes (id, name, description, teacher_id, key_stage, school_year) VALUES
        (class_uuid, 'Year 9 Mathematics', 'KS3 Mathematics class focusing on algebra and geometry', teacher_uuid, 'ks3', '2024-2025');

    -- Enroll student in class
    INSERT INTO public.class_enrollments (class_id, student_id) VALUES
        (class_uuid, student_uuid);

    -- Create sample quiz
    INSERT INTO public.quizzes (id, title, description, subject_id, created_by, key_stage, difficulty_level, status, time_limit_minutes, instructions) VALUES
        (quiz_uuid, 'Fractions Assessment', 'Test understanding of basic fraction operations', maths_id, teacher_uuid, 'ks3', 'foundation', 'published', 30, 'Answer all questions. Show your working where possible.');

    -- Create sample questions
    INSERT INTO public.quiz_questions (id, quiz_id, question_text, question_type, points, order_index, options, correct_answer) VALUES
        (question1_uuid, quiz_uuid, 'What is 1/2 + 1/4?', 'multiple_choice', 2, 1, 
         '[{"text": "1/6", "is_correct": false}, {"text": "3/4", "is_correct": true}, {"text": "2/6", "is_correct": false}, {"text": "1/3", "is_correct": false}]'::jsonb, 
         '3/4'),
        (question2_uuid, quiz_uuid, 'Simplify the fraction 8/12', 'short_answer', 2, 2, 
         null, '2/3');

    -- Assign quiz to class
    INSERT INTO public.quiz_assignments (quiz_id, class_id, assigned_by, due_date) VALUES
        (quiz_uuid, class_uuid, teacher_uuid, CURRENT_TIMESTAMP + INTERVAL '7 days');

    -- Create sample submission
    INSERT INTO public.quiz_submissions (quiz_id, student_id, status, started_at, submitted_at, max_score, attempt_number) VALUES
        (quiz_uuid, student_uuid, 'submitted', CURRENT_TIMESTAMP - INTERVAL '1 hour', CURRENT_TIMESTAMP - INTERVAL '30 minutes', 4, 1);

EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'Foreign key error during sample data creation: %', SQLERRM;
    WHEN unique_violation THEN
        RAISE NOTICE 'Unique constraint error during sample data creation: %', SQLERRM;
    WHEN OTHERS THEN
        RAISE NOTICE 'Unexpected error during sample data creation: %', SQLERRM;
END $$;