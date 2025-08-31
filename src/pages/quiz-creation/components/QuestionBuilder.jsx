import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const QuestionBuilder = ({ 
  questions = [], 
  onQuestionsChange, 
  onAddQuestion,
  onDeleteQuestion,
  onReorderQuestions 
}) => {
  const [activeTab, setActiveTab] = useState('multiple-choice');
  const [currentQuestion, setCurrentQuestion] = useState({
    id: null,
    type: 'multiple-choice',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    explanation: '',
    points: 1,
    difficulty: 'medium'
  });

  const questionTypes = [
    { id: 'multiple-choice', label: 'Multiple Choice', icon: 'CheckCircle' },
    { id: 'short-answer', label: 'Short Answer', icon: 'Type' },
    { id: 'true-false', label: 'True/False', icon: 'ToggleLeft' },
    { id: 'drag-drop', label: 'Drag & Drop', icon: 'Move' }
  ];

  const difficultyOptions = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const handleQuestionChange = (field, value) => {
    setCurrentQuestion(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...currentQuestion?.options];
    newOptions[index] = value;
    setCurrentQuestion(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const addOption = () => {
    if (currentQuestion?.options?.length < 6) {
      setCurrentQuestion(prev => ({
        ...prev,
        options: [...prev?.options, '']
      }));
    }
  };

  const removeOption = (index) => {
    if (currentQuestion?.options?.length > 2) {
      const newOptions = currentQuestion?.options?.filter((_, i) => i !== index);
      setCurrentQuestion(prev => ({
        ...prev,
        options: newOptions
      }));
    }
  };

  const handleAddQuestion = () => {
    if (currentQuestion?.question?.trim()) {
      const newQuestion = {
        ...currentQuestion,
        id: Date.now(),
        type: activeTab
      };
      onAddQuestion(newQuestion);
      
      // Reset form
      setCurrentQuestion({
        id: null,
        type: activeTab,
        question: '',
        options: activeTab === 'multiple-choice' ? ['', '', '', ''] : [],
        correctAnswer: '',
        explanation: '',
        points: 1,
        difficulty: 'medium'
      });
    }
  };

  const renderQuestionForm = () => {
    switch (activeTab) {
      case 'multiple-choice':
        return (
          <div className="space-y-4">
            <Input
              label="Question"
              type="text"
              placeholder="Enter your question"
              value={currentQuestion?.question}
              onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              required
            />
            <div className="space-y-3">
              <label className="text-body-sm font-medium text-foreground">Answer Options</label>
              {currentQuestion?.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="flex-1">
                    <Input
                      type="text"
                      placeholder={`Option ${index + 1}`}
                      value={option}
                      onChange={(e) => handleOptionChange(index, e?.target?.value)}
                    />
                  </div>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="correctAnswer"
                      value={index}
                      checked={currentQuestion?.correctAnswer === index?.toString()}
                      onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
                      className="w-4 h-4 text-primary"
                    />
                    <span className="text-body-sm text-muted-foreground">Correct</span>
                  </label>
                  {currentQuestion?.options?.length > 2 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeOption(index)}
                    >
                      <Icon name="X" size={16} />
                    </Button>
                  )}
                </div>
              ))}
              
              {currentQuestion?.options?.length < 6 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addOption}
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={16}
                >
                  Add Option
                </Button>
              )}
            </div>
          </div>
        );

      case 'short-answer':
        return (
          <div className="space-y-4">
            <Input
              label="Question"
              type="text"
              placeholder="Enter your question"
              value={currentQuestion?.question}
              onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              required
            />
            <Input
              label="Sample Answer"
              type="text"
              placeholder="Enter a sample correct answer"
              value={currentQuestion?.correctAnswer}
              onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
              description="This will help with automated grading"
            />
          </div>
        );

      case 'true-false':
        return (
          <div className="space-y-4">
            <Input
              label="Question"
              type="text"
              placeholder="Enter your true/false question"
              value={currentQuestion?.question}
              onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              required
            />
            <div className="space-y-3">
              <label className="text-body-sm font-medium text-foreground">Correct Answer</label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="trueFalseAnswer"
                    value="true"
                    checked={currentQuestion?.correctAnswer === 'true'}
                    onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="text-body-sm text-foreground">True</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="trueFalseAnswer"
                    value="false"
                    checked={currentQuestion?.correctAnswer === 'false'}
                    onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
                    className="w-4 h-4 text-primary"
                  />
                  <span className="text-body-sm text-foreground">False</span>
                </label>
              </div>
            </div>
          </div>
        );

      case 'drag-drop':
        return (
          <div className="space-y-4">
            <Input
              label="Question"
              type="text"
              placeholder="Enter your drag and drop question"
              value={currentQuestion?.question}
              onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              required
            />
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-body-sm text-muted-foreground text-center">
                Drag & Drop question builder coming soon
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Question Type Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {questionTypes?.map((type) => (
            <button
              key={type?.id}
              onClick={() => setActiveTab(type?.id)}
              className={`
                flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-body-sm transition-smooth
                ${activeTab === type?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                }
              `}
            >
              <Icon name={type?.icon} size={16} />
              <span>{type?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Question Form */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="space-y-6">
          {renderQuestionForm()}

          {/* Additional Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
            <Select
              label="Difficulty"
              options={difficultyOptions}
              value={currentQuestion?.difficulty}
              onChange={(value) => handleQuestionChange('difficulty', value)}
            />

            <Input
              label="Points"
              type="number"
              min="1"
              max="10"
              value={currentQuestion?.points}
              onChange={(e) => handleQuestionChange('points', parseInt(e?.target?.value))}
            />
          </div>

          <Input
            label="Explanation (Optional)"
            type="text"
            placeholder="Explain why this is the correct answer"
            value={currentQuestion?.explanation}
            onChange={(e) => handleQuestionChange('explanation', e?.target?.value)}
            description="This will be shown to students after they answer"
          />

          {/* Add Question Button */}
          <div className="flex justify-end pt-4">
            <Button
              variant="default"
              onClick={handleAddQuestion}
              disabled={!currentQuestion?.question?.trim()}
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
            >
              Add Question
            </Button>
          </div>
        </div>
      </div>
      {/* Questions List */}
      {questions?.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-heading-sm font-heading font-medium text-foreground">
            Questions ({questions?.length})
          </h3>
          
          <div className="space-y-3">
            {questions?.map((question, index) => (
              <div
                key={question?.id}
                className="bg-card border border-border rounded-lg p-4 hover:shadow-educational-md transition-smooth"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-body-sm font-medium text-muted-foreground">
                        Q{index + 1}
                      </span>
                      <span className="px-2 py-1 bg-primary/10 text-primary text-caption rounded-md">
                        {question?.type?.replace('-', ' ')}
                      </span>
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-caption rounded-md">
                        {question?.points} {question?.points === 1 ? 'point' : 'points'}
                      </span>
                    </div>
                    <p className="text-body-sm text-foreground mb-2">{question?.question}</p>
                    {question?.type === 'multiple-choice' && (
                      <div className="text-caption text-muted-foreground">
                        {question?.options?.length} options
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteQuestion(question?.id)}
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionBuilder;