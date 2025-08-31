import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const DemoCredentials = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const credentials = [
    {
      role: 'Student',
      email: 'student@stagewise.co.uk',
      password: 'student123',
      description: 'Access student dashboard with quiz taking interface',
      icon: 'User',
      color: 'text-primary'
    },
    {
      role: 'Teacher',
      email: 'teacher@stagewise.co.uk',
      password: 'teacher123',
      description: 'Create quizzes and manage class performance',
      icon: 'GraduationCap',
      color: 'text-secondary'
    },
    {
      role: 'Administrator',
      email: 'admin@stagewise.co.uk',
      password: 'admin123',
      description: 'Full platform management and user administration',
      icon: 'Settings',
      color: 'text-accent'
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text);
  };

  return (
    <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-border">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setIsExpanded(!isExpanded)}
        iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
        iconPosition="right"
        iconSize={16}
        className="w-full justify-between text-muted-foreground hover:text-foreground"
      >
        <div className="flex items-center space-x-2">
          <Icon name="Key" size={16} />
          <span>Demo Credentials</span>
        </div>
      </Button>
      {isExpanded && (
        <div className="mt-4 space-y-3 animate-slide-in-from-top">
          {credentials?.map((cred, index) => (
            <div 
              key={index}
              className="p-3 bg-card rounded-md border border-border shadow-educational"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name={cred?.icon} size={16} className={cred?.color} />
                  <span className="text-body-sm font-medium text-foreground">
                    {cred?.role}
                  </span>
                </div>
              </div>

              <p className="text-caption text-muted-foreground mb-3">
                {cred?.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-muted/50 rounded text-caption">
                  <span className="text-muted-foreground">Email:</span>
                  <div className="flex items-center space-x-2">
                    <code className="text-foreground font-mono">{cred?.email}</code>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(cred?.email)}
                      className="h-6 w-6"
                    >
                      <Icon name="Copy" size={12} />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 bg-muted/50 rounded text-caption">
                  <span className="text-muted-foreground">Password:</span>
                  <div className="flex items-center space-x-2">
                    <code className="text-foreground font-mono">{cred?.password}</code>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => copyToClipboard(cred?.password)}
                      className="h-6 w-6"
                    >
                      <Icon name="Copy" size={12} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex items-center space-x-2 text-caption text-muted-foreground mt-3 pt-3 border-t border-border">
            <Icon name="Info" size={14} />
            <span>Click the copy icons to quickly fill the login form</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoCredentials;