import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = ({ activities = [] }) => {
  const defaultActivities = [
    {
      id: 1,
      type: 'user_registration',
      title: 'New Teacher Registration',
      description: 'Emma Wilson has requested teacher account access',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      icon: 'UserPlus',
      color: 'success'
    },
    {
      id: 2,
      type: 'quiz_completion',
      title: 'Quiz Completed',
      description: '25 students completed "Mathematics Key Stage 3 Assessment"',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      icon: 'CheckCircle',
      color: 'primary'
    },
    {
      id: 3,
      type: 'system_alert',
      title: 'System Maintenance',
      description: 'Scheduled maintenance completed successfully',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      icon: 'AlertTriangle',
      color: 'warning'
    },
    {
      id: 4,
      type: 'question_import',
      title: 'Question Bank Update',
      description: 'Mr. Thompson imported 50 new Science questions',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      icon: 'Upload',
      color: 'primary'
    },
    {
      id: 5,
      type: 'user_login',
      title: 'Admin Login',
      description: 'Sarah Mitchell logged into admin panel',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      icon: 'LogIn',
      color: 'success'
    }
  ];

  const currentActivities = activities?.length > 0 ? activities : defaultActivities;

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getIconColor = (color) => {
    const colors = {
      primary: 'text-primary',
      success: 'text-success',
      warning: 'text-warning',
      error: 'text-error'
    };
    return colors?.[color] || colors?.primary;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-educational">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-heading-sm font-heading font-semibold text-foreground">Recent Activity</h3>
        <Icon name="Activity" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4 max-h-80 overflow-y-auto">
        {currentActivities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-smooth">
            <div className={`mt-0.5 ${getIconColor(activity?.color)}`}>
              <Icon name={activity?.icon} size={16} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-body-sm font-medium text-foreground truncate">
                  {activity?.title}
                </h4>
                <span className="text-caption text-muted-foreground ml-2 flex-shrink-0">
                  {formatTimestamp(activity?.timestamp)}
                </span>
              </div>
              
              <p className="text-body-sm text-muted-foreground line-clamp-2">
                {activity?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="text-body-sm text-primary hover:text-primary/80 font-medium transition-smooth">
          View all activity
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;