import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentResultCard = ({ 
  result, 
  onViewDetails, 
  className = "" 
}) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 hover:shadow-educational-md transition-smooth ${className}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-body-md font-medium text-foreground mb-1">
            {result?.quizTitle}
          </h4>
          <div className="flex items-center space-x-3 text-body-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="BookOpen" size={12} />
              <span>{result?.subject}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={12} />
              <span>{formatDate(result?.completedAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={12} />
              <span>{formatTime(result?.completedAt)}</span>
            </div>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full ${getScoreBgColor(result?.score)}`}>
          <span className={`text-body-sm font-semibold ${getScoreColor(result?.score)}`}>
            {result?.score}%
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="text-body-sm font-medium text-foreground">
            {result?.correctAnswers}
          </div>
          <div className="text-caption text-muted-foreground">Correct</div>
        </div>
        <div className="text-center">
          <div className="text-body-sm font-medium text-foreground">
            {result?.totalQuestions}
          </div>
          <div className="text-caption text-muted-foreground">Total</div>
        </div>
        <div className="text-center">
          <div className="text-body-sm font-medium text-foreground">
            {result?.timeTaken}m
          </div>
          <div className="text-caption text-muted-foreground">Time</div>
        </div>
      </div>
      {result?.feedback && (
        <div className="mb-4 p-3 bg-muted rounded-md">
          <div className="flex items-start space-x-2">
            <Icon name="MessageSquare" size={14} className="text-primary mt-0.5" />
            <p className="text-body-sm text-muted-foreground">
              {result?.feedback}
            </p>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {result?.isHomework && (
            <div className="flex items-center space-x-1 text-warning">
              <Icon name="Home" size={12} />
              <span className="text-caption">Homework</span>
            </div>
          )}
          {result?.grade && (
            <div className="flex items-center space-x-1 text-primary">
              <Icon name="Award" size={12} />
              <span className="text-caption">Grade {result?.grade}</span>
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onViewDetails(result)}
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={12}
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default RecentResultCard;