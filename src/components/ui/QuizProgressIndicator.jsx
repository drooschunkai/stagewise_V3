import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const QuizProgressIndicator = ({ 
  currentQuestion = 1, 
  totalQuestions = 10, 
  answeredQuestions = [], 
  flaggedQuestions = [],
  onQuestionSelect,
  onPrevious,
  onNext,
  onFlag,
  timeRemaining = null,
  quizTitle = "Quiz Assessment"
}) => {
  const [showQuestionGrid, setShowQuestionGrid] = useState(false);
  
  const progressPercentage = (currentQuestion / totalQuestions) * 100;
  const answeredCount = answeredQuestions?.length;
  const flaggedCount = flaggedQuestions?.length;

  const formatTime = (seconds) => {
    if (!seconds) return null;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  const getQuestionStatus = (questionNumber) => {
    if (answeredQuestions?.includes(questionNumber)) return 'answered';
    if (flaggedQuestions?.includes(questionNumber)) return 'flagged';
    if (questionNumber === currentQuestion) return 'current';
    return 'unanswered';
  };

  const getQuestionStatusColor = (status) => {
    switch (status) {
      case 'answered': return 'bg-success text-success-foreground';
      case 'flagged': return 'bg-warning text-warning-foreground';
      case 'current': return 'bg-primary text-primary-foreground';
      default: return 'bg-muted text-muted-foreground hover:bg-muted/80';
    }
  };

  return (
    <div className="bg-card border-b border-border shadow-educational sticky top-16 z-50">
      {/* Desktop Progress Header */}
      <div className="hidden md:block px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <h2 className="text-heading-sm font-heading font-medium text-foreground">
              {quizTitle}
            </h2>
            <div className="text-body-sm text-muted-foreground">
              Question {currentQuestion} of {totalQuestions}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {timeRemaining && (
              <div className="flex items-center space-x-2 text-body-sm">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className={`font-mono ${timeRemaining < 300 ? 'text-error' : 'text-foreground'}`}>
                  {formatTime(timeRemaining)}
                </span>
              </div>
            )}
            
            <div className="flex items-center space-x-4 text-body-sm text-muted-foreground">
              <span>Answered: {answeredCount}</span>
              {flaggedCount > 0 && <span>Flagged: {flaggedCount}</span>}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2 mb-4">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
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

          <div className="flex items-center space-x-2">
            <Button
              variant={flaggedQuestions?.includes(currentQuestion) ? "warning" : "outline"}
              size="sm"
              onClick={() => onFlag(currentQuestion)}
              iconName="Flag"
              iconPosition="left"
              iconSize={16}
            >
              {flaggedQuestions?.includes(currentQuestion) ? 'Unflag' : 'Flag'}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowQuestionGrid(!showQuestionGrid)}
              iconName="Grid3X3"
              iconPosition="left"
              iconSize={16}
            >
              Questions
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Progress Header */}
      <div className="md:hidden px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-body-sm font-medium text-primary-foreground">
                {currentQuestion}
              </span>
            </div>
            <div>
              <div className="text-body-sm font-medium text-foreground">
                Question {currentQuestion} of {totalQuestions}
              </div>
              <div className="text-caption text-muted-foreground">
                {answeredCount} answered {flaggedCount > 0 && `• ${flaggedCount} flagged`}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {timeRemaining && (
              <div className={`text-body-sm font-mono ${timeRemaining < 300 ? 'text-error' : 'text-foreground'}`}>
                {formatTime(timeRemaining)}
              </div>
            )}
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowQuestionGrid(!showQuestionGrid)}
            >
              <Icon name="Grid3X3" size={18} />
            </Button>
          </div>
        </div>

        {/* Mobile Progress Bar */}
        <div className="w-full bg-muted rounded-full h-1.5 mb-3">
          <div 
            className="bg-primary h-1.5 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={onPrevious}
            disabled={currentQuestion === 1}
            iconName="ChevronLeft"
            iconSize={16}
          >
            Prev
          </Button>

          <Button
            variant={flaggedQuestions?.includes(currentQuestion) ? "warning" : "ghost"}
            size="sm"
            onClick={() => onFlag(currentQuestion)}
            iconName="Flag"
            iconSize={16}
          />

          <Button
            variant="outline"
            size="sm"
            onClick={onNext}
            disabled={currentQuestion === totalQuestions}
            iconName="ChevronRight"
            iconSize={16}
          >
            Next
          </Button>
        </div>
      </div>
      {/* Question Grid Overlay */}
      {showQuestionGrid && (
        <div className="border-t border-border bg-card p-4 animate-slide-in-from-top">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-heading-sm font-heading font-medium text-foreground">
              Question Navigator
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowQuestionGrid(false)}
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
                    setShowQuestionGrid(false);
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

export default QuizProgressIndicator;