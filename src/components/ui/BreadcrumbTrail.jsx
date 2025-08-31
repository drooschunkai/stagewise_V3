import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const BreadcrumbTrail = ({ 
  customBreadcrumbs = null,
  showHome = true,
  maxItems = 4,
  className = ""
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Route to breadcrumb mapping
  const routeMap = {
    '/student-dashboard': { label: 'Dashboard', icon: 'LayoutDashboard' },
    '/quiz-taking-interface': { label: 'Take Quiz', icon: 'BookOpen', parent: '/student-dashboard' },
    '/quiz-creation': { label: 'Create Quiz', icon: 'PlusCircle' },
    '/quiz-creation/new': { label: 'New Quiz', icon: 'FileText', parent: '/quiz-creation' },
    '/quiz-creation/edit': { label: 'Edit Quiz', icon: 'Edit', parent: '/quiz-creation' },
    '/class-management': { label: 'Manage Classes', icon: 'Users' },
    '/class-management/students': { label: 'Students', icon: 'User', parent: '/class-management' },
    '/class-management/assignments': { label: 'Assignments', icon: 'BookOpen', parent: '/class-management' },
    '/admin-dashboard': { label: 'Admin Dashboard', icon: 'Settings' },
    '/admin-dashboard/users': { label: 'User Management', icon: 'Users', parent: '/admin-dashboard' },
    '/admin-dashboard/reports': { label: 'Reports', icon: 'BarChart3', parent: '/admin-dashboard' },
    '/admin-dashboard/settings': { label: 'System Settings', icon: 'Cog', parent: '/admin-dashboard' }
  };

  const generateBreadcrumbs = () => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [];

    // Add home if requested
    if (showHome) {
      breadcrumbs?.push({
        label: 'Home',
        path: '/',
        icon: 'Home'
      });
    }

    // Build breadcrumbs from current path
    let currentPath = '';
    pathSegments?.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const routeInfo = routeMap?.[currentPath];
      
      if (routeInfo) {
        breadcrumbs?.push({
          label: routeInfo?.label,
          path: currentPath,
          icon: routeInfo?.icon,
          isLast: index === pathSegments?.length - 1
        });
      }
    });

    // Limit breadcrumbs if too many
    if (breadcrumbs?.length > maxItems) {
      const firstItem = breadcrumbs?.[0];
      const lastItems = breadcrumbs?.slice(-2);
      return [
        firstItem,
        { label: '...', path: null, isEllipsis: true },
        ...lastItems
      ];
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs on login or root dashboard pages
  const hiddenPaths = ['/login', '/student-dashboard', '/admin-dashboard'];
  if (hiddenPaths?.includes(location?.pathname) || breadcrumbs?.length <= 1) {
    return null;
  }

  const handleBreadcrumbClick = (path) => {
    if (path && !path?.includes('...')) {
      navigate(path);
    }
  };

  return (
    <nav 
      className={`flex items-center space-x-1 text-body-sm ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-1">
        {breadcrumbs?.map((crumb, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={14} 
                className="text-muted-foreground mx-1" 
              />
            )}
            
            {crumb?.isEllipsis ? (
              <span className="text-muted-foreground px-2">...</span>
            ) : crumb?.isLast ? (
              <span className="flex items-center space-x-1.5 text-foreground font-medium">
                {crumb?.icon && (
                  <Icon name={crumb?.icon} size={14} className="text-primary" />
                )}
                <span>{crumb?.label}</span>
              </span>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleBreadcrumbClick(crumb?.path)}
                className="h-auto p-1.5 text-muted-foreground hover:text-foreground transition-smooth"
              >
                <div className="flex items-center space-x-1.5">
                  {crumb?.icon && (
                    <Icon name={crumb?.icon} size={14} />
                  )}
                  <span>{crumb?.label}</span>
                </div>
              </Button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default BreadcrumbTrail;