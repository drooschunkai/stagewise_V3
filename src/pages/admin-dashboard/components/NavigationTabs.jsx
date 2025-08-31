import React from 'react';
import Button from '../../../components/ui/Button';

const NavigationTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'LayoutDashboard',
      description: 'Platform statistics and metrics'
    },
    {
      id: 'user-management',
      label: 'User Management',
      icon: 'Users',
      description: 'Manage students, teachers, and admins'
    },
    {
      id: 'question-bank',
      label: 'Question Bank',
      icon: 'BookOpen',
      description: 'Curriculum-aligned question repository'
    },
    {
      id: 'system-settings',
      label: 'System Settings',
      icon: 'Settings',
      description: 'Platform configuration and preferences'
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: 'BarChart3',
      description: 'Analytics and performance reports'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-2 shadow-educational mb-6">
      <div className="flex flex-wrap gap-1">
        {tabs?.map((tab) => (
          <Button
            key={tab?.id}
            variant={activeTab === tab?.id ? "default" : "ghost"}
            onClick={() => onTabChange(tab?.id)}
            iconName={tab?.icon}
            iconPosition="left"
            iconSize={16}
            className="flex-1 min-w-0 justify-start transition-smooth"
          >
            <div className="hidden sm:block">
              <div className="font-medium">{tab?.label}</div>
              <div className="text-caption text-muted-foreground mt-0.5 hidden lg:block">
                {tab?.description}
              </div>
            </div>
            <div className="sm:hidden font-medium">{tab?.label}</div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default NavigationTabs;