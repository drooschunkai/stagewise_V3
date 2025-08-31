import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const SignUpForm = () => {
  const navigate = useNavigate();
  const { signUp, authError, loading, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (authError) {
      clearError();
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!formData.email || !formData.password || !formData.confirmPassword) {
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await signUp(formData.email, formData.password);
      if (result?.success) {
        navigate('/login');
      }
    } catch (error) {
      // Error handled in auth context
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-2 font-medium text-body-sm text-foreground">
            Email Address
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            required
            className="w-full"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label htmlFor="password" className="block mb-2 font-medium text-body-sm text-foreground">
            Password
          </label>
          <div className="relative">
            <Input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
            autoComplete="new-password"
            className="w-full pr-10"
            disabled={isSubmitting}
          />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-0 right-0 w-10 h-full text-muted-foreground hover:text-foreground"
              disabled={isSubmitting}
            >
              <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={18} />
            </Button>
          </div>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block mb-2 font-medium text-body-sm text-foreground">
            Confirm Password
          </label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            required
            autoComplete="new-password"
            className="w-full"
            disabled={isSubmitting}
          />
        </div>

        {authError && (
          <div className="flex items-start p-3 space-x-3 border rounded-lg bg-destructive/10 border-destructive/20">
            <Icon name="AlertCircle" size={18} className="text-destructive mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-body-sm text-destructive">
                Sign Up Failed
              </p>
              <p className="mt-1 text-caption text-destructive/80">
                {authError}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => navigator.clipboard?.writeText(authError)}
                className="h-auto p-1 mt-2 text-destructive/70 hover:text-destructive"
              >
                <Icon name="Copy" size={12} className="mr-1" />
                Copy Error
              </Button>
            </div>
          </div>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={!formData.email || !formData.password || !formData.confirmPassword || isSubmitting}
          loading={isSubmitting}
        >
          {isSubmitting ? 'Signing Up...' : 'Sign Up'}
        </Button>
      </form>
    </div>
  );
};

export default SignUpForm;
