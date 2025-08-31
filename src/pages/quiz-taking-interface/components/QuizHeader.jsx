import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizHeader = ({ 
  quizTitle, 
  timeRemaining, 
  onSubmit, 
  onOverview,
  totalQuestions,
  answeredCount 
}) => {
  const formatTime = (seconds) => {
    if (!seconds) return '00:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes?.toString()?.padStart(2, '0')}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  const isTimeRunningOut = timeRemaining && timeRemaining < 300; // 5 minutes

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-card border-b border-border shadow-educational">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        {/* Quiz Title */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="BookOpen" size={18} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-heading-sm font-heading font-semibold text-foreground truncate max-w-48 md:max-w-none">
              {quizTitle}
            </h1>
            <div className="text-caption text-muted-foreground">
              {answeredCount} of {totalQuestions} answered
            </div>
          </div>
        </div>

        {/* Timer and Actions */}
        <div className="flex items-center space-x-3">
          {/* Timer */}
          {timeRemaining && (
            <div className={`
              flex items-center space-x-2 px-3 py-2 rounded-lg border
              ${isTimeRunningOut 
                ? 'bg-error/10 border-error text-error' :'bg-muted border-border text-foreground'
              }
            `}>
              <Icon 
                name="Clock" 
                size={16} 
                className={isTimeRunningOut ? 'text-error' : 'text-muted-foreground'} 
              />
              <span className="font-mono text-body-sm font-medium">
                {formatTime(timeRemaining)}
              </span>
            </div>
          )}

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onOverview}
              iconName="List"
              iconPosition="left"
              iconSize={16}
            >
              Overview
            </Button>
            
            <Button
              variant="default"
              size="sm"
              onClick={onSubmit}
              iconName="Send"
              iconPosition="left"
              iconSize={16}
            >
              Submit Quiz
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onOverview}
            >
              <Icon name="List" size={18} />
            </Button>
            
            <Button
              variant="default"
              size="sm"
              onClick={onSubmit}
              iconName="Send"
              iconSize={16}
            >
              Submit
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default QuizHeader;