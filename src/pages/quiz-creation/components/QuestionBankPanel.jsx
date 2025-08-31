import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const QuestionBankPanel = ({ onAddFromBank }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedKeyStage, setSelectedKeyStage] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [selectedQuestions, setSelectedQuestions] = useState([]);

  // Mock question bank data
  const questionBank = [
    {
      id: 'qb_1',
      question: 'What is the process by which plants make their own food?',
      type: 'multiple-choice',
      subject: 'science',
      keyStage: 'ks2',
      difficulty: 'medium',
      options: ['Respiration', 'Photosynthesis', 'Digestion', 'Absorption'],
      correctAnswer: '1',
      explanation: 'Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to create glucose and oxygen.',
      points: 2,
      tags: ['biology', 'plants', 'photosynthesis'],
      createdBy: 'System',
      usageCount: 45
    },
    {
      id: 'qb_2',
      question: 'What is 25% of 80?',
      type: 'short-answer',
      subject: 'mathematics',
      keyStage: 'ks3',
      difficulty: 'medium',
      correctAnswer: '20',
      explanation: '25% of 80 = (25/100) × 80 = 0.25 × 80 = 20',
      points: 2,
      tags: ['percentages', 'calculation'],
      createdBy: 'Ms. Johnson',
      usageCount: 32
    },
    {
      id: 'qb_3',
      question: 'The Earth revolves around the Sun.',
      type: 'true-false',
      subject: 'science',
      keyStage: 'ks1',
      difficulty: 'easy',
      correctAnswer: 'true',
      explanation: 'The Earth orbits (revolves) around the Sun, taking approximately 365 days to complete one orbit.',
      points: 1,
      tags: ['astronomy', 'solar system'],
      createdBy: 'System',
      usageCount: 78
    },
    {
      id: 'qb_4',
      question: 'Which of these is the capital city of Australia?',
      type: 'multiple-choice',
      subject: 'geography',
      keyStage: 'ks2',
      difficulty: 'medium',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
      correctAnswer: '2',
      explanation: 'Canberra is the capital city of Australia, though Sydney and Melbourne are larger cities.',
      points: 1,
      tags: ['capitals', 'australia', 'cities'],
      createdBy: 'Mr. Smith',
      usageCount: 23
    },
    {
      id: 'qb_5',
      question: 'What is the past tense of "run"?',
      type: 'short-answer',
      subject: 'english',
      keyStage: 'ks1',
      difficulty: 'easy',
      correctAnswer: 'ran',
      explanation: 'The past tense of the irregular verb "run" is "ran".',
      points: 1,
      tags: ['grammar', 'verbs', 'past tense'],
      createdBy: 'Mrs. Brown',
      usageCount: 56
    }
  ];

  const subjectOptions = [
    { value: '', label: 'All Subjects' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'english', label: 'English Language' },
    { value: 'science', label: 'Science' },
    { value: 'history', label: 'History' },
    { value: 'geography', label: 'Geography' }
  ];

  const keyStageOptions = [
    { value: '', label: 'All Key Stages' },
    { value: 'ks1', label: 'Key Stage 1' },
    { value: 'ks2', label: 'Key Stage 2' },
    { value: 'ks3', label: 'Key Stage 3' },
    { value: 'ks4', label: 'Key Stage 4' }
  ];

  const difficultyOptions = [
    { value: '', label: 'All Difficulties' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const filteredQuestions = questionBank?.filter(question => {
    const matchesSearch = !searchTerm || 
      question?.question?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      question?.tags?.some(tag => tag?.toLowerCase()?.includes(searchTerm?.toLowerCase()));
    
    const matchesSubject = !selectedSubject || question?.subject === selectedSubject;
    const matchesKeyStage = !selectedKeyStage || question?.keyStage === selectedKeyStage;
    const matchesDifficulty = !selectedDifficulty || question?.difficulty === selectedDifficulty;

    return matchesSearch && matchesSubject && matchesKeyStage && matchesDifficulty;
  });

  const handleQuestionSelect = (questionId, selected) => {
    if (selected) {
      setSelectedQuestions(prev => [...prev, questionId]);
    } else {
      setSelectedQuestions(prev => prev?.filter(id => id !== questionId));
    }
  };

  const handleSelectAll = () => {
    if (selectedQuestions?.length === filteredQuestions?.length) {
      setSelectedQuestions([]);
    } else {
      setSelectedQuestions(filteredQuestions?.map(q => q?.id));
    }
  };

  const handleAddSelected = () => {
    const questionsToAdd = questionBank?.filter(q => selectedQuestions?.includes(q?.id))?.map(q => ({
        ...q,
        id: Date.now() + Math.random() // Generate new ID for the quiz
      }));
    
    onAddFromBank(questionsToAdd);
    setSelectedQuestions([]);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getSubjectColor = (subject) => {
    const colors = {
      mathematics: 'text-blue-600 bg-blue-50',
      english: 'text-green-600 bg-green-50',
      science: 'text-purple-600 bg-purple-50',
      history: 'text-orange-600 bg-orange-50',
      geography: 'text-teal-600 bg-teal-50'
    };
    return colors?.[subject] || 'text-muted-foreground bg-muted';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-educational">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Database" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-heading-sm font-heading font-semibold text-foreground">
              Question Bank
            </h3>
            <p className="text-body-sm text-muted-foreground">
              Browse and reuse existing questions
            </p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {/* Search and Filters */}
        <div className="space-y-4">
          <Input
            type="search"
            placeholder="Search questions, topics, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              placeholder="Filter by subject"
              options={subjectOptions}
              value={selectedSubject}
              onChange={setSelectedSubject}
            />

            <Select
              placeholder="Filter by key stage"
              options={keyStageOptions}
              value={selectedKeyStage}
              onChange={setSelectedKeyStage}
            />

            <Select
              placeholder="Filter by difficulty"
              options={difficultyOptions}
              value={selectedDifficulty}
              onChange={setSelectedDifficulty}
            />
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-body-sm text-muted-foreground">
              {filteredQuestions?.length} question{filteredQuestions?.length !== 1 ? 's' : ''} found
            </span>
            {selectedQuestions?.length > 0 && (
              <span className="text-body-sm text-primary">
                {selectedQuestions?.length} selected
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {filteredQuestions?.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleSelectAll}
                iconName={selectedQuestions?.length === filteredQuestions?.length ? "Square" : "CheckSquare"}
                iconPosition="left"
                iconSize={16}
              >
                {selectedQuestions?.length === filteredQuestions?.length ? 'Deselect All' : 'Select All'}
              </Button>
            )}

            {selectedQuestions?.length > 0 && (
              <Button
                variant="default"
                size="sm"
                onClick={handleAddSelected}
                iconName="Plus"
                iconPosition="left"
                iconSize={16}
              >
                Add Selected ({selectedQuestions?.length})
              </Button>
            )}
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredQuestions?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Search" size={32} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-body-sm text-muted-foreground">
                No questions found matching your criteria
              </p>
            </div>
          ) : (
            filteredQuestions?.map((question) => (
              <div
                key={question?.id}
                className={`
                  border rounded-lg p-4 transition-smooth cursor-pointer
                  ${selectedQuestions?.includes(question?.id)
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/30'
                  }
                `}
                onClick={() => handleQuestionSelect(question?.id, !selectedQuestions?.includes(question?.id))}
              >
                <div className="flex items-start space-x-3">
                  <div className="mt-1">
                    <input
                      type="checkbox"
                      checked={selectedQuestions?.includes(question?.id)}
                      onChange={(e) => handleQuestionSelect(question?.id, e?.target?.checked)}
                      className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                      onClick={(e) => e?.stopPropagation()}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 text-caption rounded-md ${getSubjectColor(question?.subject)}`}>
                        {question?.subject}
                      </span>
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-caption rounded-md">
                        {question?.keyStage?.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 text-caption rounded-md ${getDifficultyColor(question?.difficulty)}`}>
                        {question?.difficulty}
                      </span>
                      <span className="px-2 py-1 bg-primary/10 text-primary text-caption rounded-md">
                        {question?.type?.replace('-', ' ')}
                      </span>
                    </div>

                    <p className="text-body-sm text-foreground mb-2 line-clamp-2">
                      {question?.question}
                    </p>

                    <div className="flex items-center justify-between text-caption text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <span>{question?.points} point{question?.points !== 1 ? 's' : ''}</span>
                        <span>Used {question?.usageCount} times</span>
                        <span>By {question?.createdBy}</span>
                      </div>

                      <div className="flex items-center space-x-1">
                        {question?.tags?.slice(0, 2)?.map((tag, index) => (
                          <span key={index} className="px-1.5 py-0.5 bg-background rounded text-caption">
                            #{tag}
                          </span>
                        ))}
                        {question?.tags?.length > 2 && (
                          <span className="text-caption">+{question?.tags?.length - 2}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionBankPanel;