import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Platform Logo */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-educational-md">
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 text-primary-foreground"
            fill="currentColor"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
      </div>

      {/* Welcome Text */}
      <div className="space-y-2">
        <h1 className="text-heading-lg font-heading font-bold text-foreground">
          Welcome to StageWise
        </h1>
        <p className="text-body-md text-muted-foreground max-w-sm mx-auto">
          Sign in to access your personalised learning dashboard and UK National Curriculum assessments
        </p>
      </div>

      {/* Trust Indicators */}
      <div className="flex items-center justify-center space-x-4 mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-1.5 text-caption text-muted-foreground">
          <Icon name="Shield" size={14} className="text-success" />
          <span>UK GDPR Compliant</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-1.5 text-caption text-muted-foreground">
          <Icon name="GraduationCap" size={14} className="text-primary" />
          <span>National Curriculum Aligned</span>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;