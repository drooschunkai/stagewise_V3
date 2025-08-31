import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  const currentYear = new Date()?.getFullYear();

  return (
    <footer className="mt-12 pt-8 border-t border-border">
      {/* Educational Compliance Badges */}
      <div className="flex items-center justify-center space-x-6 mb-6">
        <div className="flex items-center space-x-2 text-caption text-muted-foreground">
          <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
            <Icon name="CheckCircle" size={14} className="text-success" />
          </div>
          <div>
            <div className="font-medium text-foreground">DfE Approved</div>
            <div className="text-muted-foreground">Department for Education</div>
          </div>
        </div>

        <div className="w-px h-12 bg-border"></div>

        <div className="flex items-center space-x-2 text-caption text-muted-foreground">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Award" size={14} className="text-primary" />
          </div>
          <div>
            <div className="font-medium text-foreground">Key Stages 1-4</div>
            <div className="text-muted-foreground">Curriculum Aligned</div>
          </div>
        </div>

        <div className="w-px h-12 bg-border"></div>

        <div className="flex items-center space-x-2 text-caption text-muted-foreground">
          <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
            <Icon name="Lock" size={14} className="text-secondary" />
          </div>
          <div>
            <div className="font-medium text-foreground">Secure Platform</div>
            <div className="text-muted-foreground">ISO 27001 Certified</div>
          </div>
        </div>
      </div>

      {/* Support Links */}
      <div className="flex items-center justify-center space-x-6 mb-4 text-body-sm">
        <a 
          href="#" 
          className="text-muted-foreground hover:text-primary transition-smooth flex items-center space-x-1"
        >
          <Icon name="HelpCircle" size={14} />
          <span>Help Centre</span>
        </a>
        <a 
          href="#" 
          className="text-muted-foreground hover:text-primary transition-smooth flex items-center space-x-1"
        >
          <Icon name="Phone" size={14} />
          <span>Support</span>
        </a>
        <a 
          href="#" 
          className="text-muted-foreground hover:text-primary transition-smooth flex items-center space-x-1"
        >
          <Icon name="FileText" size={14} />
          <span>Privacy Policy</span>
        </a>
      </div>

      {/* Copyright */}
      <div className="text-center text-caption text-muted-foreground">
        <p>
          © {currentYear} StageWise Educational Technology Ltd. All rights reserved.
        </p>
        <p className="mt-1">
          Registered in England &amp; Wales. Company No. 12345678
        </p>
      </div>
    </footer>
  );
};

export default LoginFooter;