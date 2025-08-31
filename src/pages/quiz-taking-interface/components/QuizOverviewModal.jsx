import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizOverviewModal = ({ 
  isOpen, 
  onClose, 
  questions = [], 
  answers = {},
  flaggedQuestions = [],
  onQuestionSelect,
  onSubmit 
}) => {
  if (!isOpen) return null;

  const answeredCount = Object.keys(answers)?.length;
  const flaggedCount = flaggedQuestions?.length;
  const unansweredCount = questions?.length - answeredCount;

  const getQuestionStatus = (questionId) => {
    if (answers?.[questionId]) return 'answered';
    if (flaggedQuestions?.includes(questionId)) return 'flagged';
    return 'unanswered';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'answered': return 'CheckCircle';
      case 'flagged': return 'Flag';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'answered': return 'text-success';
      case 'flagged': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="fixed inset-0 z-1100 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg border border-border shadow-educational-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-heading-lg font-heading font-semibold text-foreground">
              Quiz Overview
            </h2>
            <p className="text-body-md text-muted-foreground mt-1">
              Review your progress before submitting
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Stats */}
        <div className="p-6 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-success/10 border border-success/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Icon name="CheckCircle" size={20} className="text-success" />
                <div>
                  <div className="text-heading-md font-heading font-semibold text-success">
                    {answeredCount}
                  </div>
                  <div className="text-body-sm text-success/80">Answered</div>
                </div>
              </div>
            </div>

            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Icon name="Flag" size={20} className="text-warning" />
                <div>
                  <div className="text-heading-md font-heading font-semibold text-warning">
                    {flaggedCount}
                  </div>
                  <div className="text-body-sm text-warning/80">Flagged</div>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Icon name="Circle" size={20} className="text-muted-foreground" />
                <div>
                  <div className="text-heading-md font-heading font-semibold text-foreground">
                    {unansweredCount}
                  </div>
                  <div className="text-body-sm text-muted-foreground">Unanswered</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Questions List */}
        <div className="p-6 overflow-y-auto max-h-96">
          <div className="space-y-3">
            {questions?.map((question, index) => {
              const status = getQuestionStatus(question?.id);
              const questionNumber = index + 1;
              
              return (
                <div
                  key={question?.id}
                  onClick={() => {
                    onQuestionSelect(questionNumber);
                    onClose();
                  }}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-smooth group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-body-sm font-medium text-primary">
                      {questionNumber}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-body-md font-medium text-foreground group-hover:text-primary transition-smooth line-clamp-1">
                        {question?.text}
                      </h4>
                      <div className="flex items-center space-x-2 mt-1 text-caption text-muted-foreground">
                        <span>{question?.subject}</span>
                        <span>•</span>
                        <span>{question?.difficulty}</span>
                        <span>•</span>
                        <span>{question?.points} points</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={getStatusIcon(status)} 
                      size={20} 
                      className={getStatusColor(status)} 
                    />
                    <Icon name="ChevronRight" size={16} className="text-muted-foreground group-hover:text-primary transition-smooth" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-muted/30">
          <div className="text-body-sm text-muted-foreground">
            {unansweredCount > 0 && (
              <span className="text-warning">
                {unansweredCount} question{unansweredCount !== 1 ? 's' : ''} remaining
              </span>
            )}
            {unansweredCount === 0 && (
              <span className="text-success">All questions completed!</span>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Continue Quiz
            </Button>
            <Button
              variant="default"
              onClick={onSubmit}
              iconName="Send"
              iconPosition="left"
              iconSize={16}
            >
              Submit Quiz
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizOverviewModal;