import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const StudentRoster = ({ selectedClass, onStudentSelect, selectedStudents = [] }) => {
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');

  const mockStudents = {
    'year-7-maths': [
      {
        id: 1,
        name: 'Emma Thompson',
        email: 'emma.thompson@school.edu',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        recentScore: 92,
        completionRate: 95,
        lastActivity: '2 hours ago',
        status: 'active',
        quizzesCompleted: 12,
        averageScore: 88
      },
      {
        id: 2,
        name: 'James Wilson',
        email: 'james.wilson@school.edu',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        recentScore: 78,
        completionRate: 82,
        lastActivity: '1 day ago',
        status: 'active',
        quizzesCompleted: 10,
        averageScore: 75
      },
      {
        id: 3,
        name: 'Sarah Johnson',
        email: 'sarah.johnson@school.edu',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        recentScore: 85,
        completionRate: 90,
        lastActivity: '3 hours ago',
        status: 'active',
        quizzesCompleted: 11,
        averageScore: 82
      },
      {
        id: 4,
        name: 'Michael Brown',
        email: 'michael.brown@school.edu',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        recentScore: 65,
        completionRate: 70,
        lastActivity: '2 days ago',
        status: 'inactive',
        quizzesCompleted: 8,
        averageScore: 68
      },
      {
        id: 5,
        name: 'Lucy Davis',
        email: 'lucy.davis@school.edu',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
        recentScore: 94,
        completionRate: 98,
        lastActivity: '1 hour ago',
        status: 'active',
        quizzesCompleted: 13,
        averageScore: 91
      }
    ]
  };

  const students = mockStudents?.[selectedClass] || mockStudents?.['year-7-maths'];

  const filteredStudents = students?.filter(student =>
    student?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    student?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const sortedStudents = [...filteredStudents]?.sort((a, b) => {
    let aValue = a?.[sortBy];
    let bValue = b?.[sortBy];
    
    if (typeof aValue === 'string') {
      aValue = aValue?.toLowerCase();
      bValue = bValue?.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      onStudentSelect(sortedStudents?.map(s => s?.id));
    } else {
      onStudentSelect([]);
    }
  };

  const handleSelectStudent = (studentId, checked) => {
    if (checked) {
      onStudentSelect([...selectedStudents, studentId]);
    } else {
      onStudentSelect(selectedStudents?.filter(id => id !== studentId));
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getStatusBadge = (status) => {
    const baseClasses = 'inline-flex items-center px-2 py-1 rounded-full text-caption font-medium';
    if (status === 'active') {
      return `${baseClasses} bg-success/10 text-success`;
    }
    return `${baseClasses} bg-muted text-muted-foreground`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-educational">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <h3 className="text-heading-md font-heading font-semibold text-foreground">
              Student Roster
            </h3>
            <p className="text-body-sm text-muted-foreground">
              {sortedStudents?.length} students in class
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="pl-10 pr-4 py-2 border border-border rounded-lg text-body-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
            
            <Button variant="outline" iconName="UserPlus" iconPosition="left" iconSize={16}>
              Add Student
            </Button>
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4">
                <Checkbox
                  checked={selectedStudents?.length === sortedStudents?.length && sortedStudents?.length > 0}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 text-body-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Student</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4 hidden md:table-cell">
                <button
                  onClick={() => handleSort('recentScore')}
                  className="flex items-center space-x-1 text-body-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Recent Score</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4 hidden lg:table-cell">
                <button
                  onClick={() => handleSort('completionRate')}
                  className="flex items-center space-x-1 text-body-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Completion Rate</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4 hidden lg:table-cell">
                <button
                  onClick={() => handleSort('lastActivity')}
                  className="flex items-center space-x-1 text-body-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Last Activity</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">Status</th>
              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents?.map((student) => (
              <tr key={student?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                <td className="p-4">
                  <Checkbox
                    checked={selectedStudents?.includes(student?.id)}
                    onChange={(e) => handleSelectStudent(student?.id, e?.target?.checked)}
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={student?.avatar}
                      alt={student?.name}
                      className="w-10 h-10 rounded-full object-cover"
                      onError={(e) => {
                        e.target.src = '/assets/images/no_image.png';
                      }}
                    />
                    <div>
                      <div className="text-body-sm font-medium text-foreground">
                        {student?.name}
                      </div>
                      <div className="text-caption text-muted-foreground">
                        {student?.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4 hidden md:table-cell">
                  <span className={`text-body-sm font-medium ${getScoreColor(student?.recentScore)}`}>
                    {student?.recentScore}%
                  </span>
                </td>
                <td className="p-4 hidden lg:table-cell">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${student?.completionRate}%` }}
                      />
                    </div>
                    <span className="text-body-sm text-foreground">
                      {student?.completionRate}%
                    </span>
                  </div>
                </td>
                <td className="p-4 hidden lg:table-cell">
                  <span className="text-body-sm text-muted-foreground">
                    {student?.lastActivity}
                  </span>
                </td>
                <td className="p-4">
                  <span className={getStatusBadge(student?.status)}>
                    {student?.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="icon">
                      <Icon name="Eye" size={16} />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Icon name="MessageSquare" size={16} />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Icon name="MoreHorizontal" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentRoster;