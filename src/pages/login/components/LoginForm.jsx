import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const LoginForm = () => {
  const navigate = useNavigate();
  const { signIn, authError, loading, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (authError) {
      clearError();
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!formData?.email || !formData?.password) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await signIn(formData?.email, formData?.password);
      
      if (result?.success) {
        // Navigation will be handled by the auth context
        // We'll redirect based on user role once profile is loaded
        // For now, just clear the form
        setFormData({ email: '', password: '' });
      }
    } catch (error) {
      // Error handling is done in the auth context
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-fill demo credentials
  const fillDemoCredentials = (email, password) => {
    setFormData({ email, password });
    clearError();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Field */}
        <div>
          <label 
            htmlFor="email" 
            className="block text-body-sm font-medium text-foreground mb-2"
          >
            Email Address
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData?.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            required
            className="w-full"
            disabled={isSubmitting}
          />
        </div>

        {/* Password Field */}
        <div>
          <label 
            htmlFor="password" 
            className="block text-body-sm font-medium text-foreground mb-2"
          >
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData?.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full pr-10"
              disabled={isSubmitting}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-0 h-full w-10 text-muted-foreground hover:text-foreground"
              disabled={isSubmitting}
            >
              <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={18} />
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {authError && (
          <div className="flex items-start space-x-3 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <Icon name="AlertCircle" size={18} className="text-destructive mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-body-sm text-destructive font-medium">
                Sign In Failed
              </p>
              <p className="text-caption text-destructive/80 mt-1">
                {authError}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => navigator.clipboard?.writeText(authError)}
                className="mt-2 h-auto p-1 text-destructive/70 hover:text-destructive"
              >
                <Icon name="Copy" size={12} className="mr-1" />
                Copy Error
              </Button>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full"
          disabled={!formData?.email || !formData?.password || isSubmitting}
          loading={isSubmitting}
        >
          {isSubmitting ? 'Signing In...' : 'Sign In'}
        </Button>
      </form>
      {/* Quick Demo Access Buttons */}
      <div className="pt-4 border-t border-border">
        <p className="text-caption text-muted-foreground text-center mb-3">
          Quick Demo Access
        </p>
        <div className="grid grid-cols-1 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fillDemoCredentials('student@stagewise.co.uk', 'student123')}
            iconName="User"
            iconPosition="left"
            iconSize={14}
            className="justify-start text-primary hover:text-primary"
            disabled={isSubmitting}
          >
            Student Access
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fillDemoCredentials('teacher@stagewise.co.uk', 'teacher123')}
            iconName="GraduationCap"
            iconPosition="left"
            iconSize={14}
            className="justify-start text-secondary hover:text-secondary"
            disabled={isSubmitting}
          >
            Teacher Access
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fillDemoCredentials('admin@stagewise.co.uk', 'admin123')}
            iconName="Settings"
            iconPosition="left"
            iconSize={14}
            className="justify-start text-accent hover:text-accent"
            disabled={isSubmitting}
          >
            Admin Access
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;