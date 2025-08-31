import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WelcomeHeader = ({ 
  studentName = "Student", 
  keyStage = 3,
  onViewProfile,
  className = "" 
}) => {
  const getCurrentGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getCurrentDate = () => {
    const today = new Date();
    return today?.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className={`bg-gradient-to-r from-primary to-secondary rounded-lg p-6 text-white ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Icon name="User" size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-heading-lg font-heading font-bold text-white">
                {getCurrentGreeting()}, {studentName}!
              </h1>
              <p className="text-body-sm text-white/80">
                Key Stage {keyStage} • {getCurrentDate()}
              </p>
            </div>
          </div>
          
          <p className="text-body-md text-white/90 mb-4">
            Ready to continue your learning journey? Let's explore some quizzes tailored just for you.
          </p>
        </div>

        <div className="hidden md:flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onViewProfile}
            className="text-white hover:bg-white/10 border-white/20"
            iconName="Settings"
            iconPosition="left"
            iconSize={16}
          >
            Profile
          </Button>
          
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
            <Icon name="BookOpen" size={28} className="text-white" />
          </div>
        </div>
      </div>

      {/* Mobile Profile Button */}
      <div className="md:hidden mt-4 flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewProfile}
          className="text-white hover:bg-white/10 border-white/20"
          iconName="Settings"
          iconPosition="left"
          iconSize={16}
        >
          Profile
        </Button>
      </div>
    </div>
  );
};

export default WelcomeHeader;