import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import NotificationCenter from '../../components/ui/NotificationCenter';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import UserStatsCard from './components/UserStatsCard';
import UsageMetricsChart from './components/UsageMetricsChart';
import ActivityFeed from './components/ActivityFeed';
import QuickActionsPanel from './components/QuickActionsPanel';
import NavigationTabs from './components/NavigationTabs';
import SystemStatusIndicator from './components/SystemStatusIndicator';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [systemStatus, setSystemStatus] = useState('operational');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Mock data for user statistics
  const userStats = [
    {
      title: 'Total Students',
      value: 2847,
      change: '+12%',
      changeType: 'increase',
      icon: 'Users',
      color: 'primary'
    },
    {
      title: 'Active Teachers',
      value: 156,
      change: '+3%',
      changeType: 'increase',
      icon: 'GraduationCap',
      color: 'success'
    },
    {
      title: 'Active Sessions',
      value: 89,
      change: '-5%',
      changeType: 'decrease',
      icon: 'Activity',
      color: 'warning'
    },
    {
      title: 'System Uptime',
      value: 99.8,
      change: '+0.2%',
      changeType: 'increase',
      icon: 'Server',
      color: 'success'
    }
  ];

  // Mock data for usage metrics
  const weeklyUsageData = [
    { name: 'Mon', value: 245, quizzes: 89, users: 156 },
    { name: 'Tue', value: 312, quizzes: 124, users: 188 },
    { name: 'Wed', value: 189, quizzes: 67, users: 122 },
    { name: 'Thu', value: 278, quizzes: 98, users: 180 },
    { name: 'Fri', value: 356, quizzes: 145, users: 211 },
    { name: 'Sat', value: 123, quizzes: 45, users: 78 },
    { name: 'Sun', value: 98, quizzes: 34, users: 64 }
  ];

  const monthlyTrendData = [
    { name: 'Jan', value: 4200 },
    { name: 'Feb', value: 4800 },
    { name: 'Mar', value: 5200 },
    { name: 'Apr', value: 4900 },
    { name: 'May', value: 5600 },
    { name: 'Jun', value: 6100 },
    { name: 'Jul', value: 5800 }
  ];

  // Handle quick actions
  const handleQuickAction = (actionId) => {
    switch (actionId) {
      case 'add-user': console.log('Opening add user modal');
        break;
      case 'import-questions': console.log('Opening question import interface');
        break;
      case 'generate-report': console.log('Generating system report');
        break;
      case 'system-settings': setActiveTab('system-settings');
        break;
      case 'backup-data': console.log('Initiating data backup');
        break;
      case 'send-notification':
        console.log('Opening notification composer');
        break;
      default:
        console.log('Unknown action:', actionId);
    }
  };

  // Handle tab changes
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  // Handle sidebar toggle
  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Handle notification actions
  const handleMarkAsRead = (notificationId) => {
    console.log('Marking notification as read:', notificationId);
  };

  const handleMarkAllAsRead = () => {
    console.log('Marking all notifications as read');
  };

  const handleNotificationClick = (notification) => {
    console.log('Notification clicked:', notification);
  };

  // Mock notification data for admin
  const adminNotifications = [
    {
      id: 1,
      type: 'system_alert',
      title: 'System Update Required',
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
  ];

  useEffect(() => {
    // Simulate system status monitoring
    const statusInterval = setInterval(() => {
      const statuses = ['operational', 'operational', 'operational', 'degraded'];
      const randomStatus = statuses?.[Math.floor(Math.random() * statuses?.length)];
      setSystemStatus(randomStatus);
    }, 30000); // Check every 30 seconds

    return () => clearInterval(statusInterval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="admin" onToggleSidebar={handleToggleSidebar} />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h1 className="text-heading-xl font-heading font-bold text-foreground mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-body-lg text-muted-foreground">
                  Comprehensive platform oversight and management
                </p>
              </div>
              
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <SystemStatusIndicator status={systemStatus} />
                <NotificationCenter 
                  userRole="admin" 
                  notifications={adminNotifications}
                  onMarkAsRead={handleMarkAsRead}
                  onMarkAllAsRead={handleMarkAllAsRead}
                  onNotificationClick={handleNotificationClick}
                />
              </div>
            </div>
            
            <BreadcrumbTrail />
          </div>

          {/* Navigation Tabs */}
          <NavigationTabs 
            activeTab={activeTab} 
            onTabChange={handleTabChange} 
          />

          {/* Overview Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* User Statistics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {userStats?.map((stat, index) => (
                  <UserStatsCard
                    key={index}
                    title={stat?.title}
                    value={stat?.value}
                    change={stat?.change}
                    changeType={stat?.changeType}
                    icon={stat?.icon}
                    color={stat?.color}
                  />
                ))}
              </div>

              {/* Main Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Top Left: Platform Usage Metrics */}
                <div className="space-y-6">
                  <UsageMetricsChart
                    type="bar"
                    title="Weekly Platform Usage"
                    data={weeklyUsageData}
                    dataKey="value"
                    color="#2563EB"
                  />
                </div>

                {/* Top Right: Monthly Trends */}
                <div className="space-y-6">
                  <UsageMetricsChart
                    type="line"
                    title="Monthly User Growth Trend"
                    data={monthlyTrendData}
                    dataKey="value"
                    color="#10B981"
                  />
                </div>

                {/* Bottom Left: Recent Activity Feed */}
                <div>
                  <ActivityFeed />
                </div>

                {/* Bottom Right: Quick Actions Panel */}
                <div>
                  <QuickActionsPanel onActionClick={handleQuickAction} />
                </div>
              </div>
            </div>
          )}

          {/* Other Tab Placeholders */}
          {activeTab !== 'overview' && (
            <div className="bg-card border border-border rounded-lg p-8 shadow-educational text-center">
              <h2 className="text-heading-lg font-heading font-semibold text-foreground mb-4">
                {activeTab?.split('-')?.map(word => 
                  word?.charAt(0)?.toUpperCase() + word?.slice(1)
                )?.join(' ')}
              </h2>
              <p className="text-body-lg text-muted-foreground mb-6">
                This section is under development. Advanced administrative features will be available here.
              </p>
              <div className="flex justify-center space-x-4">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth"
                >
                  Back to Overview
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;