import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsCard = ({ 
  title, 
  value, 
  subtitle, 
  icon, 
  trend, 
  trendValue, 
  color = 'primary',
  className = "" 
}) => {
  const getColorClasses = (colorName) => {
    const colors = {
      primary: 'text-primary bg-primary/10',
      success: 'text-success bg-success/10',
      warning: 'text-warning bg-warning/10',
      error: 'text-error bg-error/10',
      secondary: 'text-secondary bg-secondary/10'
    };
    return colors?.[colorName] || colors?.primary;
  };

  const getTrendColor = (trendType) => {
    switch (trendType) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getTrendIcon = (trendType) => {
    switch (trendType) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 hover:shadow-educational-md transition-smooth ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${getColorClasses(color)}`}>
          <Icon name={icon} size={24} />
        </div>
        
        {trend && trendValue && (
          <div className={`flex items-center space-x-1 ${getTrendColor(trend)}`}>
            <Icon name={getTrendIcon(trend)} size={16} />
            <span className="text-body-sm font-medium">{trendValue}</span>
          </div>
        )}
      </div>

      <div className="space-y-1">
        <h3 className="text-heading-lg font-heading font-bold text-foreground">
          {value}
        </h3>
        <p className="text-body-md font-medium text-foreground">
          {title}
        </p>
        {subtitle && (
          <p className="text-body-sm text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatsCard;