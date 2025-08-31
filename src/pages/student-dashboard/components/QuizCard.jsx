import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuizCard = ({ 
  quiz, 
  onStartQuiz, 
  className = "" 
}) => {
  const navigate = useNavigate();
  const [timeRemaining, setTimeRemaining] = useState('');

  // Calculate time remaining for due date
  useEffect(() => {
    if (!quiz?.due_date) return;

    const updateTimeRemaining = () => {
      const now = new Date();
      const dueDate = new Date(quiz.due_date);
      const timeDiff = dueDate - now;

      if (timeDiff <= 0) {
        setTimeRemaining('Overdue');
      } else {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        
        if (days > 0) {
          setTimeRemaining(`${days}d ${hours}h remaining`);
        } else if (hours > 0) {
          setTimeRemaining(`${hours}h remaining`);
        } else {
          const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
          setTimeRemaining(`${minutes}m remaining`);
        }
      }
    };

    updateTimeRemaining();
    const interval = setInterval(updateTimeRemaining, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [quiz?.due_date]);

  const handleStartQuiz = () => {
    if (onStartQuiz) {
      onStartQuiz(quiz);
    } else {
      navigate('/quiz-taking-interface', { 
        state: { 
          quiz: quiz,
          mode: 'take'
        } 
      });
    }
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'foundation':
        return 'text-green-600 bg-green-50';
      case 'higher':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-blue-600 bg-blue-50';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'in_progress':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default:
        return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-xl p-6 shadow-educational hover:shadow-educational-lg transition-all duration-200 ${className}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-h4 font-semibold text-foreground mb-2">
            {quiz?.title || 'Sample Quiz'}
          </h3>
          <div className="flex items-center space-x-4 text-caption text-muted-foreground">
            <span className="flex items-center space-x-1">
              <Icon name="BookOpen" size={14} />
              <span>{quiz?.subjects?.name || quiz?.subject || 'Mathematics'}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>{quiz?.time_limit_minutes ? `${quiz?.time_limit_minutes} min` : '30 min'}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Target" size={14} />
              <span>{quiz?.total_questions || 10} questions</span>
            </span>
          </div>
        </div>
        
        {/* Difficulty Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz?.difficulty_level || 'mixed')}`}>
          {quiz?.difficulty_level === 'foundation' ? 'Foundation' : 
           quiz?.difficulty_level === 'higher' ? 'Higher' : 'Mixed Level'}
        </div>
      </div>
      {/* Description */}
      {quiz?.description && (
        <p className="text-body-sm text-muted-foreground mb-4">
          {quiz?.description}
        </p>
      )}
      {/* Status and Progress */}
      <div className="space-y-3 mb-4">
        {/* Quiz Status */}
        <div className="flex items-center justify-between">
          <span className="text-body-sm text-foreground">Status:</span>
          <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(quiz?.status || 'available')}`}>
            {quiz?.status === 'completed' ? 'Completed' :
             quiz?.status === 'in_progress' ? 'In Progress' : 'Available'}
          </span>
        </div>

        {/* Due Date */}
        {quiz?.due_date && (
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-foreground">Due Date:</span>
            <div className="text-right">
              <div className="text-body-sm text-foreground">
                {new Date(quiz.due_date)?.toLocaleDateString('en-GB', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </div>
              <div className={`text-xs ${timeRemaining === 'Overdue' ? 'text-destructive' : 'text-muted-foreground'}`}>
                {timeRemaining}
              </div>
            </div>
          </div>
        )}

        {/* Previous Score (if completed) */}
        {quiz?.status === 'completed' && quiz?.last_score !== undefined && (
          <div className="flex items-center justify-between">
            <span className="text-body-sm text-foreground">Last Score:</span>
            <div className="text-right">
              <div className="text-body-sm font-medium text-foreground">
                {quiz?.last_score}%
              </div>
              <div className="text-xs text-muted-foreground">
                {quiz?.last_attempt_date && `on ${new Date(quiz.last_attempt_date)?.toLocaleDateString('en-GB')}`}
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-caption text-muted-foreground">
          <Icon name="Users" size={14} />
          <span>{quiz?.class_name || 'Year 9 Mathematics'}</span>
        </div>

        <div className="flex items-center space-x-2">
          {quiz?.status === 'completed' ? (
            <>
              <Button
                variant="outline"
                size="sm"
                iconName="FileText"
                iconPosition="left"
                iconSize={14}
                onClick={() => navigate('/quiz-results', { state: { quiz } })}
              >
                View Results
              </Button>
              <Button
                size="sm"
                iconName="RotateCcw"
                iconPosition="left"
                iconSize={14}
                onClick={handleStartQuiz}
              >
                Retake
              </Button>
            </>
          ) : quiz?.status === 'in_progress' ? (
            <Button
              size="sm"
              iconName="Play"
              iconPosition="left"
              iconSize={14}
              onClick={handleStartQuiz}
              className="bg-yellow-600 hover:bg-yellow-700"
            >
              Continue
            </Button>
          ) : (
            <Button
              size="sm"
              iconName="Play"
              iconPosition="left"
              iconSize={14}
              onClick={handleStartQuiz}
            >
              Start Quiz
            </Button>
          )}
        </div>
      </div>
      {/* Homework Badge */}
      {quiz?.is_homework && (
        <div className="absolute top-4 right-4">
          <div className="bg-accent text-white px-2 py-1 rounded-md text-xs font-medium">
            Homework
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizCard;