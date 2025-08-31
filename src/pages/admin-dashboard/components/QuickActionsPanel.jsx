import React from 'react';
import Button from '../../../components/ui/Button';

const QuickActionsPanel = ({ onActionClick }) => {
  const quickActions = [
    {
      id: 'add-user',
      title: 'Add User',
      description: 'Create new student or teacher account',
      icon: 'UserPlus',
      variant: 'default',
      action: () => onActionClick?.('add-user')
    },
    {
      id: 'import-questions',
      title: 'Import Questions',
      description: 'Bulk upload quiz questions from CSV/Excel',
      icon: 'Upload',
      variant: 'outline',
      action: () => onActionClick?.('import-questions')
    },
    {
      id: 'generate-report',
      title: 'Generate Report',
      description: 'Create system performance report',
      icon: 'FileText',
      variant: 'outline',
      action: () => onActionClick?.('generate-report')
    },
    {
      id: 'system-settings',
      title: 'System Settings',
      description: 'Configure platform preferences',
      icon: 'Settings',
      variant: 'outline',
      action: () => onActionClick?.('system-settings')
    },
    {
      id: 'backup-data',
      title: 'Backup Data',
      description: 'Create system backup',
      icon: 'Database',
      variant: 'outline',
      action: () => onActionClick?.('backup-data')
    },
    {
      id: 'send-notification',
      title: 'Send Notification',
      description: 'Broadcast message to users',
      icon: 'Bell',
      variant: 'outline',
      action: () => onActionClick?.('send-notification')
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-educational">
      <h3 className="text-heading-sm font-heading font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {quickActions?.map((action) => (
          <div key={action?.id} className="group">
            <Button
              variant={action?.variant}
              onClick={action?.action}
              iconName={action?.icon}
              iconPosition="left"
              iconSize={16}
              fullWidth
              className="h-auto p-4 justify-start group-hover:shadow-educational-md transition-smooth"
            >
              <div className="text-left">
                <div className="font-medium text-body-sm">{action?.title}</div>
                <div className="text-caption text-muted-foreground mt-0.5">
                  {action?.description}
                </div>
              </div>
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <Button
          variant="ghost"
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={14}
          fullWidth
          className="text-primary hover:text-primary/80"
        >
          View all administrative tools
        </Button>
      </div>
    </div>
  );
};

export default QuickActionsPanel;