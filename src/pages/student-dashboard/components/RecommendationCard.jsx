import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationCard = ({ 
  recommendation, 
  onStartPractice, 
  className = "" 
}) => {
  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'Lightbulb';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 hover:shadow-educational-md transition-smooth ${className}`}>
      <div className="flex items-start space-x-3 mb-3">
        <div className={`p-2 rounded-md ${getPriorityColor(recommendation?.priority)}`}>
          <Icon name={getPriorityIcon(recommendation?.priority)} size={16} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-body-md font-medium text-foreground">
              {recommendation?.title}
            </h4>
            <span className={`px-2 py-1 rounded-md text-caption font-medium ${getPriorityColor(recommendation?.priority)}`}>
              {recommendation?.priority}
            </span>
          </div>
          
          <p className="text-body-sm text-muted-foreground mb-3">
            {recommendation?.description}
          </p>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-muted-foreground">Subject:</span>
          <span className="font-medium text-foreground">{recommendation?.subject}</span>
        </div>
        
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-muted-foreground">Topic:</span>
          <span className="font-medium text-foreground">{recommendation?.topic}</span>
        </div>

        <div className="flex items-center justify-between text-body-sm">
          <span className="text-muted-foreground">Current Score:</span>
          <span className="font-medium text-foreground">{recommendation?.currentScore}%</span>
        </div>

        <div className="flex items-center justify-between text-body-sm">
          <span className="text-muted-foreground">Target Score:</span>
          <span className="font-medium text-success">{recommendation?.targetScore}%</span>
        </div>
      </div>
      {recommendation?.skills && recommendation?.skills?.length > 0 && (
        <div className="mb-4">
          <div className="text-body-sm text-muted-foreground mb-2">Skills to improve:</div>
          <div className="flex flex-wrap gap-1">
            {recommendation?.skills?.map((skill, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground text-caption rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-body-sm text-muted-foreground">
          <Icon name="Target" size={14} />
          <span>Est. {recommendation?.estimatedTime} mins</span>
        </div>

        <Button
          variant="default"
          size="sm"
          onClick={() => onStartPractice(recommendation)}
          iconName="Play"
          iconPosition="left"
          iconSize={14}
        >
          Start Practice
        </Button>
      </div>
    </div>
  );
};

export default RecommendationCard;