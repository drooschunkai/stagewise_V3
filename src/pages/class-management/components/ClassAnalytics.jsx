import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

import Button from '../../../components/ui/Button';

const ClassAnalytics = ({ selectedClass }) => {
  const [activeTab, setActiveTab] = useState('performance');

  const performanceData = [
    { name: 'Week 1', average: 75, completed: 22 },
    { name: 'Week 2', average: 78, completed: 25 },
    { name: 'Week 3', average: 82, completed: 24 },
    { name: 'Week 4', average: 79, completed: 26 },
    { name: 'Week 5', average: 85, completed: 23 },
    { name: 'Week 6', average: 88, completed: 27 }
  ];

  const subjectDistribution = [
    { name: 'Excellent (90-100%)', value: 25, color: '#059669' },
    { name: 'Good (80-89%)', value: 35, color: '#2563EB' },
    { name: 'Average (70-79%)', value: 25, color: '#D97706' },
    { name: 'Needs Improvement (<70%)', value: 15, color: '#DC2626' }
  ];

  const topicPerformance = [
    { topic: 'Algebra', score: 92, difficulty: 'Medium' },
    { topic: 'Geometry', score: 85, difficulty: 'Hard' },
    { topic: 'Statistics', score: 78, difficulty: 'Easy' },
    { topic: 'Trigonometry', score: 71, difficulty: 'Hard' },
    { topic: 'Calculus', score: 68, difficulty: 'Very Hard' }
  ];

  const tabs = [
    { id: 'performance', label: 'Performance Trends', icon: 'TrendingUp' },
    { id: 'distribution', label: 'Score Distribution', icon: 'PieChart' },
    { id: 'topics', label: 'Topic Analysis', icon: 'BookOpen' }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-success bg-success/10';
      case 'Medium': return 'text-primary bg-primary/10';
      case 'Hard': return 'text-warning bg-warning/10';
      case 'Very Hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-educational">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-heading-md font-heading font-semibold text-foreground">
              Class Analytics
            </h3>
            <p className="text-body-sm text-muted-foreground">
              Performance insights and trends
            </p>
          </div>
          
          <Button variant="outline" iconName="Download" iconPosition="left" iconSize={16}>
            Export Data
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-1 mt-4">
          {tabs?.map((tab) => (
            <Button
              key={tab?.id}
              variant={activeTab === tab?.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab(tab?.id)}
              iconName={tab?.icon}
              iconPosition="left"
              iconSize={16}
            >
              {tab?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        {activeTab === 'performance' && (
          <div>
            <div className="mb-4">
              <h4 className="text-heading-sm font-heading font-medium text-foreground mb-2">
                Weekly Performance Trends
              </h4>
              <p className="text-body-sm text-muted-foreground">
                Average scores and completion rates over the past 6 weeks
              </p>
            </div>
            
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="name" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--color-popover)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                  <Bar 
                    dataKey="average" 
                    fill="var(--color-primary)" 
                    radius={[4, 4, 0, 0]}
                    name="Average Score (%)"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'distribution' && (
          <div>
            <div className="mb-4">
              <h4 className="text-heading-sm font-heading font-medium text-foreground mb-2">
                Score Distribution
              </h4>
              <p className="text-body-sm text-muted-foreground">
                Breakdown of student performance levels
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={subjectDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${value}%`}
                    >
                      {subjectDistribution?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-3">
                {subjectDistribution?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item?.color }}
                      />
                      <span className="text-body-sm font-medium text-foreground">
                        {item?.name}
                      </span>
                    </div>
                    <span className="text-body-sm font-medium text-foreground">
                      {item?.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'topics' && (
          <div>
            <div className="mb-4">
              <h4 className="text-heading-sm font-heading font-medium text-foreground mb-2">
                Topic Performance Analysis
              </h4>
              <p className="text-body-sm text-muted-foreground">
                Average scores by topic and difficulty level
              </p>
            </div>
            
            <div className="space-y-3">
              {topicPerformance?.map((topic, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h5 className="text-body-md font-medium text-foreground">
                        {topic?.topic}
                      </h5>
                      <span className={`px-2 py-1 rounded-full text-caption font-medium ${getDifficultyColor(topic?.difficulty)}`}>
                        {topic?.difficulty}
                      </span>
                    </div>
                    <span className={`text-body-md font-bold ${getScoreColor(topic?.score)}`}>
                      {topic?.score}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        topic?.score >= 90 ? 'bg-success' :
                        topic?.score >= 80 ? 'bg-primary' :
                        topic?.score >= 70 ? 'bg-warning' : 'bg-error'
                      }`}
                      style={{ width: `${topic?.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassAnalytics;