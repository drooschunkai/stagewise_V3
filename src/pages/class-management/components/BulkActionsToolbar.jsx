import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActionsToolbar = ({ selectedStudents = [], onClearSelection }) => {
  const [showQuizAssignment, setShowQuizAssignment] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState('');

  const availableQuizzes = [
    { value: 'math-algebra-basics', label: 'Algebra Basics Quiz', subject: 'Mathematics' },
    { value: 'science-forces-motion', label: 'Forces and Motion Quiz', subject: 'Science' },
    { value: 'english-shakespeare', label: 'Shakespeare Literature Quiz', subject: 'English' },
    { value: 'history-world-war-2', label: 'World War 2 Quiz', subject: 'History' }
  ];

  const quizOptions = availableQuizzes?.map(quiz => ({
    value: quiz?.value,
    label: quiz?.label,
    description: quiz?.subject
  }));

  const handleAssignQuiz = () => {
    if (selectedQuiz && selectedStudents?.length > 0) {
      // Mock assignment logic
      console.log(`Assigning quiz ${selectedQuiz} to ${selectedStudents?.length} students`);
      setShowQuizAssignment(false);
      setSelectedQuiz('');
      onClearSelection();
    }
  };

  const handleGenerateReport = () => {
    console.log(`Generating report for ${selectedStudents?.length} students`);
  };

  const handleSendMessage = () => {
    console.log(`Sending message to ${selectedStudents?.length} students`);
  };

  if (selectedStudents?.length === 0) {
    return null;
  }

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6 animate-slide-in-from-top">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-body-sm font-medium text-primary-foreground">
              {selectedStudents?.length}
            </span>
          </div>
          <div>
            <h4 className="text-body-md font-medium text-foreground">
              {selectedStudents?.length} student{selectedStudents?.length !== 1 ? 's' : ''} selected
            </h4>
            <p className="text-body-sm text-muted-foreground">
              Choose an action to apply to selected students
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowQuizAssignment(!showQuizAssignment)}
            iconName="BookOpen"
            iconPosition="left"
            iconSize={16}
          >
            Assign Quiz
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleGenerateReport}
            iconName="FileText"
            iconPosition="left"
            iconSize={16}
          >
            Generate Report
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleSendMessage}
            iconName="MessageSquare"
            iconPosition="left"
            iconSize={16}
          >
            Send Message
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
            iconSize={16}
          >
            Clear
          </Button>
        </div>
      </div>
      {/* Quiz Assignment Panel */}
      {showQuizAssignment && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div className="md:col-span-2">
              <Select
                label="Select Quiz to Assign"
                options={quizOptions}
                value={selectedQuiz}
                onChange={setSelectedQuiz}
                searchable
                placeholder="Choose a quiz..."
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="default"
                size="sm"
                onClick={handleAssignQuiz}
                disabled={!selectedQuiz}
                iconName="Send"
                iconPosition="left"
                iconSize={16}
              >
                Assign Quiz
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowQuizAssignment(false)}
                iconName="X"
                iconSize={16}
              />
            </div>
          </div>

          <div className="mt-3 p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-2 text-body-sm text-muted-foreground">
              <Icon name="Info" size={16} />
              <span>
                Quiz will be assigned to {selectedStudents?.length} selected student{selectedStudents?.length !== 1 ? 's' : ''} with a default due date of 7 days from now.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkActionsToolbar;