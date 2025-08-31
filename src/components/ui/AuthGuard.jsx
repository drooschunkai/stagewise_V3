import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Button from './Button';
import Icon from '../AppIcon';

const AuthGuard = ({ 
  children, 
  roles = [], 
  fallback = null,
  showPreviewBanner = true 
}) => {
  const { user, userProfile, loading, isAuthenticated } = useAuth();

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authenticated - show preview or fallback
  if (!isAuthenticated) {
    if (showPreviewBanner && !fallback) {
      return (
        <div className="min-h-screen bg-background">
          {/* Preview Mode Banner */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-border">
            <div className="container mx-auto px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Icon name="Eye" size={18} className="text-primary" />
                  <div>
                    <p className="text-body-sm font-medium text-foreground">
                      Preview Mode - Demo Content
                    </p>
                    <p className="text-caption text-muted-foreground">
                      Sign in to access your personalized dashboard and data
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => window.location.href = '/login'}
                  size="sm"
                  iconName="LogIn"
                  iconPosition="left"
                  iconSize={16}
                >
                  Sign In
                </Button>
              </div>
            </div>
          </div>
          
          {/* Preview Content */}
          <div className="relative">
            {/* Subtle overlay to indicate preview mode */}
            <div className="absolute inset-0 bg-muted/20 pointer-events-none z-10 opacity-50"></div>
            <div className="relative z-20">
              {children}
            </div>
          </div>
        </div>
      );
    }
    
    return fallback || (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6">
          <Icon name="Lock" size={48} className="text-muted-foreground mx-auto" />
          <div>
            <h2 className="text-h3 font-semibold text-foreground mb-2">
              Authentication Required
            </h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to access this content.
            </p>
            <Button
              onClick={() => window.location.href = '/login'}
              iconName="LogIn"
              iconPosition="left"
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Check role authorization
  if (roles?.length > 0 && userProfile && !roles?.includes(userProfile?.role)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-6">
          <Icon name="Shield" size={48} className="text-muted-foreground mx-auto" />
          <div>
            <h2 className="text-h3 font-semibold text-foreground mb-2">
              Access Restricted
            </h2>
            <p className="text-muted-foreground mb-6">
              You do not have permission to access this page.
            </p>
            <Button
              onClick={() => window.history?.back()}
              variant="outline"
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated and authorized
  return <>{children}</>;
};

export default AuthGuard;