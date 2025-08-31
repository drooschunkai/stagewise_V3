import React from 'react';
import Icon from '../../../components/AppIcon';

const ClassMetrics = ({ selectedClass }) => {
  const mockMetrics = {
    'year-7-maths': {
      averageScore: 78,
      completionRate: 85,
      activeQuizzes: 3,
      recentActivity: 12,
      topPerformer: 'Emma Thompson',
      improvement: '+5.2%'
    },
    'year-8-science': {
      averageScore: 82,
      completionRate: 91,
      activeQuizzes: 2,
      recentActivity: 8,
      topPerformer: 'James Wilson',
      improvement: '+3.8%'
    },
    'year-9-english': {
      averageScore: 75,
      completionRate: 88,
      activeQuizzes: 4,
      recentActivity: 15,
      topPerformer: 'Sarah Johnson',
      improvement: '+2.1%'
    },
    'year-10-history': {
      averageScore: 80,
      completionRate: 93,
      activeQuizzes: 1,
      recentActivity: 6,
      topPerformer: 'Michael Brown',
      improvement: '+4.5%'
    },
    'year-11-physics': {
      averageScore: 85,
      completionRate: 89,
      activeQuizzes: 2,
      recentActivity: 9,
      topPerformer: 'Lucy Davis',
      improvement: '+6.3%'
    }
  };

  const metrics = mockMetrics?.[selectedClass] || mockMetrics?.['year-7-maths'];

  const metricCards = [
    {
      title: 'Average Score',
      value: `${metrics?.averageScore}%`,
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10',
      change: metrics?.improvement
    },
    {
      title: 'Completion Rate',
      value: `${metrics?.completionRate}%`,
      icon: 'CheckCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Active Quizzes',
      value: metrics?.activeQuizzes,
      icon: 'BookOpen',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      title: 'Recent Activity',
      value: `${metrics?.recentActivity} today`,
      icon: 'Activity',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metricCards?.map((card, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-4 shadow-educational">
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 ${card?.bgColor} rounded-lg flex items-center justify-center`}>
              <Icon name={card?.icon} size={20} className={card?.color} />
            </div>
            {card?.change && (
              <span className="text-caption text-success font-medium">
                {card?.change}
              </span>
            )}
          </div>
          
          <div className="space-y-1">
            <div className="text-heading-lg font-heading font-bold text-foreground">
              {card?.value}
            </div>
            <div className="text-body-sm text-muted-foreground">
              {card?.title}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClassMetrics;