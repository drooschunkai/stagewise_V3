import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ userRole = 'student', isCollapsed = false, onToggleSidebar }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const location = useLocation();
  const navigate = useNavigate();

  // Role-based navigation items
  const getNavigationItems = () => {
    const baseItems = [
      { 
        label: 'Dashboard', 
        path: `/${userRole}-dashboard`, 
        icon: 'LayoutDashboard',
        roles: ['student', 'teacher', 'admin']
      }
    ];

    const roleSpecificItems = {
      student: [
        { label: 'Take Quiz', path: '/quiz-taking-interface', icon: 'BookOpen', roles: ['student'] }
      ],
      teacher: [
        { label: 'Create Quiz', path: '/quiz-creation', icon: 'PlusCircle', roles: ['teacher'] },
        { label: 'Manage Classes', path: '/class-management', icon: 'Users', roles: ['teacher'] }
      ],
      admin: [
        { label: 'Admin Panel', path: '/admin-dashboard', icon: 'Settings', roles: ['admin'] }
      ]
    };

    return [...baseItems, ...(roleSpecificItems?.[userRole] || [])];
  };

  const navigationItems = getNavigationItems();

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location?.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-card border-b border-border shadow-educational">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-4">
          {onToggleSidebar && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="lg:hidden"
            >
              <Icon name="Menu" size={20} />
            </Button>
          )}
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-primary-foreground"
                fill="currentColor"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-heading-md font-heading font-semibold text-foreground">
              StageWise
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Button
              key={item?.path}
              variant={isActivePath(item?.path) ? "default" : "ghost"}
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={16}
              className="transition-smooth"
            >
              {item?.label}
            </Button>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-3">
          {/* Notifications */}
          {(userRole === 'teacher' || userRole === 'admin') && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <Icon name="Bell" size={20} />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {notifications > 9 ? '9+' : notifications}
                  </span>
                )}
              </Button>
            </div>
          )}

          {/* Profile Menu */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
            >
              <Icon name="User" size={20} />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="md:hidden"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border shadow-educational-md animate-slide-in-from-top">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <Button
                key={item?.path}
                variant={isActivePath(item?.path) ? "default" : "ghost"}
                onClick={() => handleNavigation(item?.path)}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={16}
                fullWidth
                className="justify-start transition-smooth"
              >
                {item?.label}
              </Button>
            ))}
            
            {/* Mobile Profile Section */}
            <div className="pt-4 mt-4 border-t border-border">
              <Button
                variant="ghost"
                iconName="User"
                iconPosition="left"
                iconSize={16}
                fullWidth
                className="justify-start"
              >
                Profile
              </Button>
              <Button
                variant="ghost"
                iconName="Settings"
                iconPosition="left"
                iconSize={16}
                fullWidth
                className="justify-start"
              >
                Settings
              </Button>
              <Button
                variant="ghost"
                iconName="LogOut"
                iconPosition="left"
                iconSize={16}
                fullWidth
                className="justify-start text-error hover:text-error hover:bg-error/10"
              >
                Sign Out
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;