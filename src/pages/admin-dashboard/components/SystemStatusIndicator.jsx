import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatusIndicator = ({ status = 'operational' }) => {
  const statusConfig = {
    operational: {
      color: 'success',
      icon: 'CheckCircle',
      label: 'All Systems Operational',
      description: 'Platform running smoothly'
    },
    maintenance: {
      color: 'warning',
      icon: 'AlertTriangle',
      label: 'Maintenance Mode',
      description: 'Scheduled maintenance in progress'
    },
    degraded: {
      color: 'warning',
      icon: 'AlertCircle',
      label: 'Degraded Performance',
      description: 'Some services may be slower'
    },
    outage: {
      color: 'error',
      icon: 'XCircle',
      label: 'Service Outage',
      description: 'Critical systems unavailable'
    }
  };

  const currentStatus = statusConfig?.[status] || statusConfig?.operational;

  const getStatusClasses = (color) => {
    const classes = {
      success: 'bg-success/10 text-success border-success/20',
      warning: 'bg-warning/10 text-warning border-warning/20',
      error: 'bg-error/10 text-error border-error/20'
    };
    return classes?.[color] || classes?.success;
  };

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-2 rounded-lg border ${getStatusClasses(currentStatus?.color)}`}>
      <Icon name={currentStatus?.icon} size={16} />
      <div>
        <span className="text-body-sm font-medium">{currentStatus?.label}</span>
        <span className="text-caption ml-2 opacity-80">{currentStatus?.description}</span>
      </div>
    </div>
  );
};

export default SystemStatusIndicator;