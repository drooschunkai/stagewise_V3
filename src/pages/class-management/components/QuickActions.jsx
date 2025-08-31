import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const QuickActions = ({ selectedClass, onActionComplete }) => {
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [instructions, setInstructions] = useState('');

  const availableQuizzes = [
    { value: 'math-algebra-basics', label: 'Algebra Basics Quiz', duration: '45 mins' },
    { value: 'math-geometry-intro', label: 'Geometry Introduction Quiz', duration: '30 mins' },
    { value: 'math-statistics', label: 'Statistics and Probability Quiz', duration: '60 mins' },
    { value: 'math-trigonometry', label: 'Trigonometry Fundamentals Quiz', duration: '50 mins' }
  ];

  const quizOptions = availableQuizzes?.map(quiz => ({
    value: quiz?.value,
    label: quiz?.label,
    description: quiz?.duration
  }));

  const quickActionButtons = [
    {
      title: 'Add Students',
      description: 'Enroll new students to class',
      icon: 'UserPlus',
      color: 'bg-primary',
      textColor: 'text-primary-foreground',
      action: () => console.log('Add students')
    },
    {
      title: 'Assign Quiz',
      description: 'Assign quiz to entire class',
      icon: 'BookOpen',
      color: 'bg-secondary',
      textColor: 'text-secondary-foreground',
      action: () => setShowScheduleModal(true)
    },
    {
      title: 'Generate Report',
      description: 'Create class performance report',
      icon: 'FileText',
      color: 'bg-accent',
      textColor: 'text-accent-foreground',
      action: () => console.log('Generate report')
    },
    {
      title: 'Schedule Assessment',
      description: 'Plan upcoming assessments',
      icon: 'Calendar',
      color: 'bg-warning',
      textColor: 'text-warning-foreground',
      action: () => console.log('Schedule assessment')
    }
  ];

  const handleScheduleQuiz = () => {
    if (selectedQuiz && dueDate) {
      console.log('Scheduling quiz:', { selectedQuiz, dueDate, instructions });
      setShowScheduleModal(false);
      setSelectedQuiz('');
      setDueDate('');
      setInstructions('');
      if (onActionComplete) {
        onActionComplete('quiz_scheduled');
      }
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow?.setDate(tomorrow?.getDate() + 1);
    return tomorrow?.toISOString()?.split('T')?.[0];
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg shadow-educational">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="Zap" size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-heading-md font-heading font-semibold text-foreground">
                Quick Actions
              </h3>
              <p className="text-body-sm text-muted-foreground">
                Common classroom management tasks
              </p>
            </div>
          </div>
        </div>

        {/* Action Grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActionButtons?.map((action, index) => (
              <button
                key={index}
                onClick={action?.action}
                className="p-4 text-left border border-border rounded-lg hover:border-primary/50 hover:shadow-educational-md transition-smooth group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${action?.color} rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <Icon name={action?.icon} size={20} className={action?.textColor} />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-body-md font-medium text-foreground group-hover:text-primary transition-smooth">
                      {action?.title}
                    </h4>
                    <p className="text-body-sm text-muted-foreground mt-1">
                      {action?.description}
                    </p>
                  </div>
                  
                  <Icon name="ChevronRight" size={16} className="text-muted-foreground group-hover:text-primary transition-smooth" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Actions */}
        <div className="px-6 pb-6">
          <div className="border-t border-border pt-4">
            <h4 className="text-body-md font-medium text-foreground mb-3">
              Recent Actions
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-body-sm">
                <span className="text-muted-foreground">Quiz assigned to class</span>
                <span className="text-muted-foreground">2 hours ago</span>
              </div>
              <div className="flex items-center justify-between text-body-sm">
                <span className="text-muted-foreground">3 students added</span>
                <span className="text-muted-foreground">1 day ago</span>
              </div>
              <div className="flex items-center justify-between text-body-sm">
                <span className="text-muted-foreground">Class report generated</span>
                <span className="text-muted-foreground">3 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Schedule Quiz Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1000 p-4">
          <div className="bg-card border border-border rounded-lg shadow-educational-xl w-full max-w-md animate-slide-in-from-top">
            {/* Modal Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-heading-md font-heading font-semibold text-foreground">
                    Schedule Quiz Assignment
                  </h3>
                  <p className="text-body-sm text-muted-foreground">
                    Assign quiz to entire class with due date
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowScheduleModal(false)}
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <Select
                label="Select Quiz"
                options={quizOptions}
                value={selectedQuiz}
                onChange={setSelectedQuiz}
                searchable
                placeholder="Choose a quiz to assign..."
                required
              />

              <Input
                label="Due Date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e?.target?.value)}
                min={getTomorrowDate()}
                required
              />

              <Input
                label="Instructions (Optional)"
                type="text"
                value={instructions}
                onChange={(e) => setInstructions(e?.target?.value)}
                placeholder="Additional instructions for students..."
                description="Any special instructions or notes for this assignment"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-border">
              <div className="flex items-center justify-end space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => setShowScheduleModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={handleScheduleQuiz}
                  disabled={!selectedQuiz || !dueDate}
                  iconName="Send"
                  iconPosition="left"
                  iconSize={16}
                >
                  Schedule Quiz
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuickActions;