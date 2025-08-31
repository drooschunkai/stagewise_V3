import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentActivity = ({ selectedClass }) => {
  const mockActivities = {
    'year-7-maths': [
      {
        id: 1,
        type: 'quiz_completed',
        student: 'Emma Thompson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        action: 'completed',
        target: 'Algebra Basics Quiz',
        score: 92,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        icon: 'CheckCircle',
        color: 'text-success'
      },
      {
        id: 2,
        type: 'quiz_started',
        student: 'James Wilson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        action: 'started',
        target: 'Geometry Fundamentals Quiz',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        icon: 'Play',
        color: 'text-primary'
      },
      {
        id: 3,
        type: 'question_flagged',
        student: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        action: 'flagged question 5 in',
        target: 'Statistics Quiz',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        icon: 'Flag',
        color: 'text-warning'
      },
      {
        id: 4,
        type: 'quiz_submitted',
        student: 'Michael Brown',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        action: 'submitted',
        target: 'Trigonometry Quiz',
        score: 78,
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        icon: 'Send',
        color: 'text-secondary'
      },
      {
        id: 5,
        type: 'quiz_completed',
        student: 'Lucy Davis',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
        action: 'completed',
        target: 'Calculus Introduction Quiz',
        score: 95,
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        icon: 'CheckCircle',
        color: 'text-success'
      },
      {
        id: 6,
        type: 'assignment_due',
        student: 'System',
        action: 'reminder',
        target: 'Homework Quiz due tomorrow',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        icon: 'Clock',
        color: 'text-accent'
      }
    ]
  };

  const activities = mockActivities?.[selectedClass] || mockActivities?.['year-7-maths'];

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getActivityMessage = (activity) => {
    if (activity?.score) {
      return `${activity?.action} ${activity?.target} with ${activity?.score}% score`;
    }
    return `${activity?.action} ${activity?.target}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-educational">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-heading-md font-heading font-semibold text-foreground">
              Recent Activity
            </h3>
            <p className="text-body-sm text-muted-foreground">
              Latest student interactions and submissions
            </p>
          </div>
          
          <Button variant="ghost" iconName="RefreshCw" iconSize={16}>
            Refresh
          </Button>
        </div>
      </div>
      {/* Activity Feed */}
      <div className="p-6">
        <div className="space-y-4">
          {activities?.map((activity, index) => (
            <div key={activity?.id} className="flex items-start space-x-4 p-3 hover:bg-muted/30 rounded-lg transition-smooth">
              {/* Avatar or System Icon */}
              <div className="flex-shrink-0">
                {activity?.student === 'System' ? (
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon name={activity?.icon} size={16} className={activity?.color} />
                  </div>
                ) : (
                  <img
                    src={activity?.avatar}
                    alt={activity?.student}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.target.src = '/assets/images/no_image.png';
                    }}
                  />
                )}
              </div>

              {/* Activity Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-body-sm font-medium text-foreground">
                    {activity?.student}
                  </span>
                  <Icon name={activity?.icon} size={14} className={activity?.color} />
                </div>
                
                <p className="text-body-sm text-muted-foreground mb-1">
                  {getActivityMessage(activity)}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-caption text-muted-foreground">
                    {formatTimestamp(activity?.timestamp)}
                  </span>
                  
                  {activity?.score && (
                    <span className={`text-caption font-medium px-2 py-1 rounded-full ${
                      activity?.score >= 90 ? 'bg-success/10 text-success' :
                      activity?.score >= 80 ? 'bg-primary/10 text-primary' :
                      activity?.score >= 70 ? 'bg-warning/10 text-warning': 'bg-error/10 text-error'
                    }`}>
                      {activity?.score}%
                    </span>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              {activity?.student !== 'System' && (
                <div className="flex items-center space-x-1">
                  <Button variant="ghost" size="icon">
                    <Icon name="Eye" size={14} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Icon name="MessageSquare" size={14} />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-6 text-center">
          <Button variant="outline" iconName="ChevronDown" iconPosition="right" iconSize={16}>
            Load More Activities
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;