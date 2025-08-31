import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubmitConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  totalQuestions, 
  answeredCount,
  timeRemaining 
}) => {
  if (!isOpen) return null;

  const unansweredCount = totalQuestions - answeredCount;
  const completionPercentage = Math.round((answeredCount / totalQuestions) * 100);

  const formatTime = (seconds) => {
    if (!seconds) return '00:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes?.toString()?.padStart(2, '0')}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-1100 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg border border-border shadow-educational-xl w-full max-w-md">
        {/* Header */}
        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Send" size={24} className="text-primary" />
          </div>
          <h2 className="text-heading-lg font-heading font-semibold text-foreground mb-2">
            Submit Quiz?
          </h2>
          <p className="text-body-md text-muted-foreground">
            Are you sure you want to submit your quiz? This action cannot be undone.
          </p>
        </div>

        {/* Stats */}
        <div className="px-6 pb-6">
          <div className="bg-muted/30 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-body-sm text-muted-foreground">Progress</span>
              <span className="text-body-sm font-medium text-foreground">
                {completionPercentage}% Complete
              </span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="text-center">
                <div className="text-heading-sm font-heading font-semibold text-success">
                  {answeredCount}
                </div>
                <div className="text-caption text-muted-foreground">Answered</div>
              </div>
              <div className="text-center">
                <div className="text-heading-sm font-heading font-semibold text-muted-foreground">
                  {unansweredCount}
                </div>
                <div className="text-caption text-muted-foreground">Unanswered</div>
              </div>
            </div>

            {timeRemaining && (
              <div className="flex items-center justify-center space-x-2 pt-2 border-t border-border">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-body-sm text-muted-foreground">
                  Time remaining: {formatTime(timeRemaining)}
                </span>
              </div>
            )}
          </div>

          {unansweredCount > 0 && (
            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-start space-x-2">
                <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                <div>
                  <div className="text-body-sm font-medium text-warning">
                    {unansweredCount} Question{unansweredCount !== 1 ? 's' : ''} Unanswered
                  </div>
                  <div className="text-caption text-warning/80">
                    These will be marked as incorrect if submitted now.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-3 p-6 border-t border-border bg-muted/30">
          <Button
            variant="outline"
            fullWidth
            onClick={onClose}
          >
            Continue Quiz
          </Button>
          <Button
            variant="default"
            fullWidth
            onClick={onConfirm}
            iconName="Send"
            iconPosition="left"
            iconSize={16}
          >
            Submit Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SubmitConfirmationModal;