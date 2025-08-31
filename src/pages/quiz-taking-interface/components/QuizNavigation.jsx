import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizNavigation = ({ 
  currentQuestion, 
  totalQuestions, 
  onPrevious, 
  onNext, 
  onQuestionSelect,
  answeredQuestions = [],
  flaggedQuestions = [],
  showQuestionGrid = false,
  onToggleQuestionGrid
}) => {
  const getQuestionStatus = (questionNumber) => {
    if (answeredQuestions?.includes(questionNumber)) return 'answered';
    if (flaggedQuestions?.includes(questionNumber)) return 'flagged';
    if (questionNumber === currentQuestion) return 'current';
    return 'unanswered';
  };

  const getQuestionStatusColor = (status) => {
    switch (status) {
      case 'answered': return 'bg-success text-success-foreground hover:bg-success/90';
      case 'flagged': return 'bg-warning text-warning-foreground hover:bg-warning/90';
      case 'current': return 'bg-primary text-primary-foreground hover:bg-primary/90';
      default: return 'bg-muted text-muted-foreground hover:bg-muted/80';
    }
  };

  return (
    <div className="bg-card border-t border-border shadow-educational">
      {/* Mobile Navigation */}
      <div className="md:hidden px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <Button
            variant="outline"
            size="sm"
            onClick={onPrevious}
            disabled={currentQuestion === 1}
            iconName="ChevronLeft"
            iconSize={16}
          >
            Previous
          </Button>

          <div className="flex items-center space-x-2">
            <span className="text-body-sm font-medium text-foreground">
              {currentQuestion} of {totalQuestions}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleQuestionGrid}
            >
              <Icon name="Grid3X3" size={18} />
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onNext}
            disabled={currentQuestion === totalQuestions}
            iconName="ChevronRight"
            iconPosition="right"
            iconSize={16}
          >
            Next
          </Button>
        </div>

        {/* Mobile Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={currentQuestion === 1}
            iconName="ChevronLeft"
            iconPosition="left"
            iconSize={16}
          >
            Previous
          </Button>
          
          <Button
            variant="outline"
            onClick={onNext}
            disabled={currentQuestion === totalQuestions}
            iconName="ChevronRight"
            iconPosition="right"
            iconSize={16}
          >
            Next
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-body-md text-foreground">
            Question {currentQuestion} of {totalQuestions}
          </span>
          
          <Button
            variant="ghost"
            onClick={onToggleQuestionGrid}
            iconName="Grid3X3"
            iconPosition="left"
            iconSize={16}
          >
            All Questions
          </Button>
        </div>
      </div>

      {/* Question Grid */}
      {showQuestionGrid && (
        <div className="border-t border-border bg-muted/30 p-4 animate-slide-in-from-top">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-heading-sm font-heading font-medium text-foreground">
              Question Navigator
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleQuestionGrid}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>

          <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mb-4">
            {Array.from({ length: totalQuestions }, (_, index) => {
              const questionNumber = index + 1;
              const status = getQuestionStatus(questionNumber);
              
              return (
                <button
                  key={questionNumber}
                  onClick={() => {
                    onQuestionSelect(questionNumber);
                    onToggleQuestionGrid();
                  }}
                  className={`
                    w-10 h-10 rounded-md text-body-sm font-medium transition-smooth
                    ${getQuestionStatusColor(status)}
                    hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
                  `}
                >
                  {questionNumber}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 text-caption text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-sm"></div>
              <span>Answered</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-sm"></div>
              <span>Flagged</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-sm"></div>
              <span>Current</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-muted rounded-sm"></div>
              <span>Unanswered</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizNavigation;