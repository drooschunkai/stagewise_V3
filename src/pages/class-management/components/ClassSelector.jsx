import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const ClassSelector = ({ selectedClass, onClassChange, classes = [] }) => {
  const defaultClasses = [
    { value: 'year-7-maths', label: 'Year 7 Mathematics', students: 28, subject: 'Mathematics' },
    { value: 'year-8-science', label: 'Year 8 Science', students: 24, subject: 'Science' },
    { value: 'year-9-english', label: 'Year 9 English', students: 26, subject: 'English' },
    { value: 'year-10-history', label: 'Year 10 History', students: 22, subject: 'History' },
    { value: 'year-11-physics', label: 'Year 11 Physics', students: 18, subject: 'Physics' }
  ];

  const classOptions = classes?.length > 0 ? classes : defaultClasses;
  const currentClass = classOptions?.find(c => c?.value === selectedClass) || classOptions?.[0];

  const selectOptions = classOptions?.map(cls => ({
    value: cls?.value,
    label: cls?.label,
    description: `${cls?.students} students • ${cls?.subject}`
  }));

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-educational">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Users" size={20} className="text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-heading-md font-heading font-semibold text-foreground">
              Class Management
            </h2>
            <p className="text-body-sm text-muted-foreground">
              Manage students and assignments
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Select
            label="Select Class"
            options={selectOptions}
            value={selectedClass}
            onChange={onClassChange}
            searchable
            className="mb-4"
          />
        </div>

        {currentClass && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span className="text-body-sm font-medium text-foreground">Students</span>
              </div>
              <div className="text-heading-lg font-heading font-bold text-foreground">
                {currentClass?.students}
              </div>
            </div>

            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="BookOpen" size={16} className="text-secondary" />
                <span className="text-body-sm font-medium text-foreground">Subject</span>
              </div>
              <div className="text-body-md font-medium text-foreground">
                {currentClass?.subject}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassSelector;