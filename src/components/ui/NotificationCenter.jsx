import React, { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationCenter = ({ 
  userRole = 'teacher',
  notifications = [],
  onMarkAsRead,
  onMarkAllAsRead,
  onNotificationClick
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const dropdownRef = useRef(null);

  // Sample notifications based on role
  const defaultNotifications = {
    teacher: [
      {
        id: 1,
        type: 'quiz_completed',
        title: 'Quiz Completed',
        message: 'Sarah Johnson completed "Math Quiz Chapter 5"',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        isRead: false,
        priority: 'normal',
        icon: 'CheckCircle'
      },
      {
        id: 2,
        type: 'student_question',
        title: 'Student Question',
        message: 'Alex Thompson flagged question 3 in "Science Quiz"',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        isRead: false,
        priority: 'high',
        icon: 'HelpCircle'
      },
      {
        id: 3,
        type: 'class_reminder',
        title: 'Class Reminder',
        message: 'Quiz "History Chapter 8" is due tomorrow',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        isRead: true,
        priority: 'normal',
        icon: 'Clock'
      }
    ],
    admin: [
      {
        id: 1,
        type: 'system_alert',
        title: 'System Update',
        message: 'Platform maintenance scheduled for tonight at 11 PM',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        isRead: false,
        priority: 'high',
        icon: 'AlertTriangle'
      },
      {
        id: 2,
        type: 'user_registration',
        title: 'New Teacher Registration',
        message: 'Emma Wilson has requested teacher account access',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        isRead: false,
        priority: 'normal',
        icon: 'UserPlus'
      },
      {
        id: 3,
        type: 'performance_report',
        title: 'Weekly Report Ready',
        message: 'Platform usage report for Week 32 is available',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        isRead: true,
        priority: 'low',
        icon: 'BarChart3'
      }
    ]
  };

  const currentNotifications = notifications?.length > 0 ? notifications : (defaultNotifications?.[userRole] || []);

  useEffect(() => {
    const unread = currentNotifications?.filter(n => !n?.isRead)?.length;
    setUnreadCount(unread);
  }, [currentNotifications]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'normal': return 'text-primary';
      case 'low': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification?.isRead && onMarkAsRead) {
      onMarkAsRead(notification?.id);
    }
    if (onNotificationClick) {
      onNotificationClick(notification);
    }
  };

  const handleMarkAllAsRead = () => {
    if (onMarkAllAsRead) {
      onMarkAllAsRead();
    }
  };

  if (userRole === 'student') {
    return null; // Students don't need notification center
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="relative transition-smooth"
      >
        <Icon name="Bell" size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Button>
      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-educational-lg z-1100 animate-slide-in-from-top">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="text-heading-sm font-heading font-medium text-popover-foreground">
              Notifications
            </h3>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMarkAllAsRead}
                className="text-primary hover:text-primary"
              >
                Mark all read
              </Button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {currentNotifications?.length === 0 ? (
              <div className="p-8 text-center">
                <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-body-sm text-muted-foreground">No notifications yet</p>
              </div>
            ) : (
              <div className="py-2">
                {currentNotifications?.map((notification) => (
                  <div
                    key={notification?.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`
                      px-4 py-3 hover:bg-muted/50 cursor-pointer transition-smooth border-l-2
                      ${notification?.isRead 
                        ? 'border-l-transparent' :'border-l-primary bg-primary/5'
                      }
                    `}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`mt-0.5 ${getPriorityColor(notification?.priority)}`}>
                        <Icon name={notification?.icon} size={16} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-body-sm font-medium truncate ${
                            notification?.isRead ? 'text-muted-foreground' : 'text-popover-foreground'
                          }`}>
                            {notification?.title}
                          </h4>
                          <span className="text-caption text-muted-foreground ml-2 flex-shrink-0">
                            {formatTimestamp(notification?.timestamp)}
                          </span>
                        </div>
                        
                        <p className={`text-body-sm truncate ${
                          notification?.isRead ? 'text-muted-foreground' : 'text-popover-foreground'
                        }`}>
                          {notification?.message}
                        </p>
                      </div>

                      {!notification?.isRead && (
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {currentNotifications?.length > 0 && (
            <div className="p-3 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                className="text-primary hover:text-primary"
              >
                View all notifications
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;