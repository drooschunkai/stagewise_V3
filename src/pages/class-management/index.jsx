import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import ClassSelector from './components/ClassSelector';
import ClassMetrics from './components/ClassMetrics';
import StudentRoster from './components/StudentRoster';
import BulkActionsToolbar from './components/BulkActionsToolbar';
import ClassAnalytics from './components/ClassAnalytics';
import RecentActivity from './components/RecentActivity';
import QuickActions from './components/QuickActions';

const ClassManagement = () => {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState('year-7-maths');
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleClassChange = (classValue) => {
    setSelectedClass(classValue);
    setSelectedStudents([]); // Clear selections when changing class
  };

  const handleStudentSelection = (studentIds) => {
    setSelectedStudents(studentIds);
  };

  const handleClearSelection = () => {
    setSelectedStudents([]);
  };

  const handleActionComplete = (actionType) => {
    console.log(`Action completed: ${actionType}`);
    // Refresh data or show success message
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header userRole="teacher" onToggleSidebar={() => {}} />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-1/3"></div>
              <div className="h-32 bg-muted rounded"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-24 bg-muted rounded"></div>
                ))}
              </div>
              <div className="h-96 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="teacher" onToggleSidebar={() => {}} />
      
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Breadcrumb */}
          <div className="mb-6">
            <BreadcrumbTrail />
          </div>

          {/* Class Selector */}
          <div className="mb-6">
            <ClassSelector
              selectedClass={selectedClass}
              onClassChange={handleClassChange}
            />
          </div>

          {/* Class Metrics */}
          <ClassMetrics selectedClass={selectedClass} />

          {/* Bulk Actions Toolbar */}
          <BulkActionsToolbar
            selectedStudents={selectedStudents}
            onClearSelection={handleClearSelection}
          />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            {/* Left Column - Student Roster */}
            <div className="xl:col-span-2">
              <StudentRoster
                selectedClass={selectedClass}
                onStudentSelect={handleStudentSelection}
                selectedStudents={selectedStudents}
              />
            </div>

            {/* Right Column - Quick Actions */}
            <div>
              <QuickActions
                selectedClass={selectedClass}
                onActionComplete={handleActionComplete}
              />
            </div>
          </div>

          {/* Analytics and Activity Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Class Analytics */}
            <div>
              <ClassAnalytics selectedClass={selectedClass} />
            </div>

            {/* Recent Activity */}
            <div>
              <RecentActivity selectedClass={selectedClass} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassManagement;