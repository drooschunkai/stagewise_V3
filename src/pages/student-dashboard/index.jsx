import React, { useState, useEffect } from 'react';

import Header from '../../components/ui/Header';

import WelcomeHeader from './components/WelcomeHeader';
import StatsCard from './components/StatsCard';
import QuizCard from './components/QuizCard';
import RecentResultCard from './components/RecentResultCard';
import ProgressChart from './components/ProgressChart';
import RecommendationCard from './components/RecommendationCard';
import { useAuth } from '../../contexts/AuthContext';
import { analyticsService } from '../../services/analyticsService';
import { quizService } from '../../services/quizService';
import { classService } from '../../services/classService';
import AuthGuard from '../../components/ui/AuthGuard';
import Icon from '../../components/AppIcon';


const StudentDashboard = () => {
  const { user, userProfile, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    stats: {},
    assignedQuizzes: [],
    recentSubmissions: [],
    upcomingQuizzes: [],
    classes: []
  });
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    try {
      setError('');
      
      // Load student dashboard statistics
      const statsResult = await analyticsService?.getStudentDashboardStats(user?.id);
      if (!statsResult?.success) {
        setError('Failed to load dashboard statistics');
        return;
      }

      // Load student classes
      const classesResult = await classService?.getStudentClasses(user?.id);
      if (!classesResult?.success) {
        setError('Failed to load classes');
        return;
      }

      // Get assigned quizzes from classes
      const classIds = classesResult?.enrollments?.map(e => e?.classes?.id)?.filter(Boolean) || [];
      let assignedQuizzes = [];
      
      if (classIds?.length > 0) {
        // This would require a service method to get quizzes assigned to student's classes // For now, we'll use a simple approach
        const quizzesResult = await quizService?.getQuizzes({ status: 'published' });
        if (quizzesResult?.success) {
          assignedQuizzes = quizzesResult?.quizzes?.slice(0, 6) || []; // Limit to 6 for demo
        }
      }

      setDashboardData({
        stats: statsResult?.stats,
        assignedQuizzes,
        recentSubmissions: statsResult?.stats?.recentSubmissions || [],
        upcomingQuizzes: statsResult?.stats?.upcomingQuizzes || [],
        classes: classesResult?.enrollments || []
      });

    } catch (err) {
      setError('An unexpected error occurred while loading dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = async (quiz) => {
    if (!quiz?.id || !user?.id) return;

    try {
      const result = await quizService?.startQuizAttempt(quiz?.id, user?.id);
      if (result?.success) {
        // Navigate to quiz taking interface with submission data
        window.location.href = '/quiz-taking-interface';
      } else {
        setError('Failed to start quiz: ' + result?.error);
      }
    } catch (err) {
      setError('Failed to start quiz. Please try again.');
    }
  };

  // Mock data for preview mode when not authenticated
  const mockData = {
    stats: {
      totalClasses: 4,
      assignedQuizzes: 12,
      completedQuizzes: 8,
      pendingQuizzes: 4,
      recentSubmissions: []
    },
    assignedQuizzes: [
      {
        id: 'mock-1',
        title: 'Fractions Assessment',
        subject: 'Mathematics',
        difficulty_level: 'foundation',
        time_limit_minutes: 30,
        total_questions: 10,
        due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)?.toISOString(),
        class_name: 'Year 9 Mathematics',
        status: 'available'
      },
      {
        id: 'mock-2',
        title: 'Shakespeare Analysis',
        subject: 'English',
        difficulty_level: 'higher',
        time_limit_minutes: 45,
        total_questions: 8,
        due_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)?.toISOString(),
        class_name: 'Year 9 English',
        status: 'available'
      },
      {
        id: 'mock-3',
        title: 'Forces and Motion',
        subject: 'Physics',
        difficulty_level: 'mixed',
        time_limit_minutes: 40,
        total_questions: 12,
        status: 'completed',
        last_score: 85,
        last_attempt_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)?.toISOString(),
        class_name: 'Year 9 Science'
      }
    ],
    recentSubmissions: [
      {
        quiz_id: 'mock-3',
        quizzes: { title: 'Forces and Motion', subjects: { name: 'Physics' } },
        percentage: 85,
        submitted_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)?.toISOString()
      }
    ]
  };

  const displayData = isAuthenticated ? dashboardData : mockData;

  return (
    <AuthGuard showPreviewBanner={true}>
      <div className="min-h-screen bg-background">
        {/* Main Content */}
        <div className="container mx-auto px-4 py-6 space-y-8">
          {/* Welcome Header */}
          <WelcomeHeader 
            userName={userProfile?.full_name || 'Demo Student'}
            userRole="student"
            className="mb-8"
            onViewProfile={() => {}}
          />

          {/* Error Display */}
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-destructive">{error}</p>
            </div>
          )}

          {/* Loading State */}
          {loading && isAuthenticated ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading your dashboard...</p>
            </div>
          ) : (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                  title="Total Classes"
                  value={displayData?.stats?.totalClasses || 0}
                  subtitle="Enrolled classes"
                  icon="Users"
                  color="text-primary"
                  trend={{ value: "+1", label: "this term" }}
                  trendValue="+1"
                />
                <StatsCard
                  title="Assigned Quizzes"
                  value={displayData?.stats?.assignedQuizzes || 0}
                  subtitle="Total assigned"
                  icon="FileText"
                  color="text-secondary"
                  trend={{ value: displayData?.stats?.pendingQuizzes || 0, label: "pending" }}
                  trendValue={displayData?.stats?.pendingQuizzes || 0}
                />
                <StatsCard
                  title="Completed"
                  value={displayData?.stats?.completedQuizzes || 0}
                  subtitle="Finished quizzes"
                  icon="CheckCircle"
                  color="text-green-600"
                  trend={{ 
                    value: displayData?.stats?.completedQuizzes && displayData?.stats?.assignedQuizzes 
                      ? Math.round((displayData?.stats?.completedQuizzes / displayData?.stats?.assignedQuizzes) * 100) + '%' :'0%', 
                    label: "completion rate" 
                  }}
                  trendValue={displayData?.stats?.completedQuizzes && displayData?.stats?.assignedQuizzes 
                    ? Math.round((displayData?.stats?.completedQuizzes / displayData?.stats?.assignedQuizzes) * 100) + '%' :'0%'}
                />
                <StatsCard
                  title="Average Score"
                  value="78%"
                  subtitle="Overall performance"
                  icon="TrendingUp"
                  color="text-accent"
                  trend={{ value: "+5%", label: "this month" }}
                  trendValue="+5%"
                />
              </div>

              {/* Main Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Quizzes */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Assigned Quizzes */}
                  <section>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-h3 font-semibold text-foreground">
                        Your Quizzes
                      </h2>
                      <div className="flex items-center space-x-2 text-caption text-muted-foreground">
                        <span>{displayData?.stats?.pendingQuizzes || 0} pending</span>
                      </div>
                    </div>
                    
                    {displayData?.assignedQuizzes?.length > 0 ? (
                      <div className="grid grid-cols-1 gap-4">
                        {displayData?.assignedQuizzes?.slice(0, 6)?.map((quiz, index) => (
                          <QuizCard
                            key={quiz?.id || `quiz-${index}`}
                            quiz={quiz}
                            onStartQuiz={handleStartQuiz}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="bg-card border border-border rounded-xl p-8 text-center">
                        <div className="text-muted-foreground mb-4">
                          <Icon name="FileText" size={48} className="mx-auto mb-4 opacity-50" />
                          <h3 className="text-h4 font-medium mb-2">No Quizzes Assigned</h3>
                          <p className="text-body-sm">
                            Your teachers will assign quizzes here when available.
                          </p>
                        </div>
                      </div>
                    )}
                  </section>

                  {/* Progress Chart */}
                  <section>
                    <h2 className="text-h3 font-semibold text-foreground mb-6">
                      Performance Overview
                    </h2>
                    <ProgressChart 
                      title="Recent Performance"
                      data={displayData?.recentSubmissions || []}
                      className="bg-card border border-border rounded-xl p-6"
                    />
                  </section>
                </div>

                {/* Right Column - Sidebar */}
                <div className="space-y-8">
                  {/* Recent Results */}
                  <section>
                    <h2 className="text-h3 font-semibold text-foreground mb-6">
                      Recent Results
                    </h2>
                    <div className="space-y-4">
                      {displayData?.recentSubmissions?.length > 0 ? (
                        displayData?.recentSubmissions?.slice(0, 3)?.map((submission, index) => (
                          <RecentResultCard
                            key={submission?.id || `submission-${index}`}
                            result={submission}
                            submission={submission}
                            onViewDetails={() => {}}
                          />
                        ))
                      ) : (
                        <div className="bg-card border border-border rounded-xl p-6 text-center">
                          <Icon name="BarChart3" size={32} className="mx-auto mb-3 text-muted-foreground opacity-50" />
                          <p className="text-body-sm text-muted-foreground">
                            No recent results to display
                          </p>
                        </div>
                      )}
                    </div>
                  </section>

                  {/* Recommendations */}
                  <section>
                    <h2 className="text-h3 font-semibold text-foreground mb-6">
                      Recommendations
                    </h2>
                    <div className="space-y-4">
                      <RecommendationCard
                        title="Practice Fractions"
                        description="Focus on mixed number conversions to improve your mathematics score"
                        type="improvement"
                        priority="high"
                        recommendation={{
                          title: "Practice Fractions",
                          description: "Focus on mixed number conversions to improve your mathematics score",
                          type: "improvement",
                          priority: "high"
                        }}
                        onStartPractice={() => {}}
                      />
                      <RecommendationCard
                        title="Review Forces"
                        description="Great work on physics! Try advanced problems to challenge yourself"
                        type="strength"
                        priority="medium"
                        recommendation={{
                          title: "Review Forces",
                          description: "Great work on physics! Try advanced problems to challenge yourself",
                          type: "strength",
                          priority: "medium"
                        }}
                        onStartPractice={() => {}}
                      />
                      <RecommendationCard
                        title="Reading Comprehension"
                        description="Practice analyzing poetry to prepare for upcoming English assessments"
                        type="preparation"
                        priority="medium"
                        recommendation={{
                          title: "Reading Comprehension",
                          description: "Practice analyzing poetry to prepare for upcoming English assessments",
                          type: "preparation",
                          priority: "medium"
                        }}
                        onStartPractice={() => {}}
                      />
                    </div>
                  </section>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </AuthGuard>
  );
};

export default StudentDashboard;