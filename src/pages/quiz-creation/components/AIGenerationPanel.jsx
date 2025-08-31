import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const AIGenerationPanel = ({ onGenerateQuestions, isGenerating = false }) => {
  const [generationSettings, setGenerationSettings] = useState({
    topic: '',
    questionCount: '5',
    difficulty: 'medium',
    questionTypes: ['multiple-choice'],
    keyStage: '',
    subject: ''
  });

  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [showPreview, setShowPreview] = useState(false);

  const questionCountOptions = [
    { value: '5', label: '5 questions' },
    { value: '10', label: '10 questions' },
    { value: '15', label: '15 questions' },
    { value: '20', label: '20 questions' },
    { value: '25', label: '25 questions' }
  ];

  const difficultyOptions = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
    { value: 'mixed', label: 'Mixed Difficulty' }
  ];

  const subjectOptions = [
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'english', label: 'English Language' },
    { value: 'science', label: 'Science' },
    { value: 'history', label: 'History' },
    { value: 'geography', label: 'Geography' }
  ];

  const keyStageOptions = [
    { value: 'ks1', label: 'Key Stage 1 (Ages 5-7)' },
    { value: 'ks2', label: 'Key Stage 2 (Ages 7-11)' },
    { value: 'ks3', label: 'Key Stage 3 (Ages 11-14)' },
    { value: 'ks4', label: 'Key Stage 4 (Ages 14-16)' }
  ];

  const questionTypeOptions = [
    { value: 'multiple-choice', label: 'Multiple Choice' },
    { value: 'short-answer', label: 'Short Answer' },
    { value: 'true-false', label: 'True/False' }
  ];

  // Mock AI-generated questions
  const mockGeneratedQuestions = [
    {
      id: 1,
      type: 'multiple-choice',
      question: 'What is the result of 15 + 27?',
      options: ['42', '41', '43', '40'],
      correctAnswer: '0',
      explanation: '15 + 27 = 42. Add the ones place: 5 + 7 = 12, write 2 and carry 1. Add the tens place: 1 + 2 + 1 = 4.',
      points: 1,
      difficulty: 'medium'
    },
    {
      id: 2,
      type: 'multiple-choice',
      question: 'Which of these is a prime number?',
      options: ['15', '17', '21', '25'],
      correctAnswer: '1',
      explanation: '17 is a prime number because it can only be divided by 1 and itself without leaving a remainder.',
      points: 1,
      difficulty: 'medium'
    },
    {
      id: 3,
      type: 'true-false',
      question: 'A triangle has four sides.',
      correctAnswer: 'false',
      explanation: 'A triangle has three sides, not four. A shape with four sides is called a quadrilateral.',
      points: 1,
      difficulty: 'easy'
    }
  ];

  const handleSettingChange = (field, value) => {
    setGenerationSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleQuestionTypeChange = (type, checked) => {
    setGenerationSettings(prev => ({
      ...prev,
      questionTypes: checked 
        ? [...prev?.questionTypes, type]
        : prev?.questionTypes?.filter(t => t !== type)
    }));
  };

  const handleGenerate = async () => {
    if (!generationSettings?.topic?.trim()) return;

    // Simulate AI generation
    setShowPreview(true);
    const questionsToGenerate = parseInt(generationSettings?.questionCount);
    const questions = mockGeneratedQuestions?.slice(0, Math.min(questionsToGenerate, mockGeneratedQuestions?.length));
    
    // Add more questions if needed
    const additionalQuestions = [];
    for (let i = questions?.length; i < questionsToGenerate; i++) {
      additionalQuestions?.push({
        ...mockGeneratedQuestions?.[i % mockGeneratedQuestions?.length],
        id: Date.now() + i,
        question: `Generated question ${i + 1} about ${generationSettings?.topic}`
      });
    }

    setGeneratedQuestions([...questions, ...additionalQuestions]);
  };

  const handleAcceptQuestions = () => {
    onGenerateQuestions(generatedQuestions);
    setGeneratedQuestions([]);
    setShowPreview(false);
    setGenerationSettings(prev => ({ ...prev, topic: '' }));
  };

  const handleRegenerate = () => {
    setShowPreview(false);
    setGeneratedQuestions([]);
    handleGenerate();
  };

  const isFormValid = () => {
    return generationSettings?.topic?.trim() && 
           generationSettings?.subject && 
           generationSettings?.keyStage &&
           generationSettings?.questionTypes?.length > 0;
  };

  if (showPreview) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-educational">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="Sparkles" size={20} className="text-success" />
              </div>
              <div>
                <h3 className="text-heading-sm font-heading font-semibold text-foreground">
                  Generated Questions
                </h3>
                <p className="text-body-sm text-muted-foreground">
                  {generatedQuestions?.length} questions about "{generationSettings?.topic}"
                </p>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowPreview(false)}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>
        <div className="p-6 max-h-96 overflow-y-auto">
          <div className="space-y-4">
            {generatedQuestions?.map((question, index) => (
              <div key={question?.id} className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-body-sm font-medium text-foreground">
                      Q{index + 1}
                    </span>
                    <span className="px-2 py-1 bg-primary/10 text-primary text-caption rounded-md">
                      {question?.type?.replace('-', ' ')}
                    </span>
                  </div>
                  <span className="text-caption text-muted-foreground">
                    {question?.points} point{question?.points !== 1 ? 's' : ''}
                  </span>
                </div>

                <p className="text-body-sm text-foreground mb-3">{question?.question}</p>

                {question?.type === 'multiple-choice' && (
                  <div className="space-y-2">
                    {question?.options?.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`flex items-center space-x-2 p-2 rounded ${
                          question?.correctAnswer === optionIndex?.toString()
                            ? 'bg-success/10 text-success' :'bg-background'
                        }`}
                      >
                        <span className="text-body-sm">
                          {String.fromCharCode(65 + optionIndex)}. {option}
                        </span>
                        {question?.correctAnswer === optionIndex?.toString() && (
                          <Icon name="Check" size={14} className="text-success" />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {question?.type === 'true-false' && (
                  <div className="flex space-x-4">
                    <div className={`px-3 py-1 rounded ${
                      question?.correctAnswer === 'true' ? 'bg-success/10 text-success' : 'bg-background'
                    }`}>
                      True {question?.correctAnswer === 'true' && <Icon name="Check" size={14} className="inline ml-1" />}
                    </div>
                    <div className={`px-3 py-1 rounded ${
                      question?.correctAnswer === 'false' ? 'bg-success/10 text-success' : 'bg-background'
                    }`}>
                      False {question?.correctAnswer === 'false' && <Icon name="Check" size={14} className="inline ml-1" />}
                    </div>
                  </div>
                )}

                {question?.explanation && (
                  <div className="mt-3 p-3 bg-background rounded border-l-2 border-primary">
                    <p className="text-body-sm text-muted-foreground">
                      <strong>Explanation:</strong> {question?.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 border-t border-border flex space-x-3">
          <Button
            variant="default"
            onClick={handleAcceptQuestions}
            iconName="Check"
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            Accept Questions
          </Button>
          <Button
            variant="outline"
            onClick={handleRegenerate}
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            Regenerate
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg shadow-educational">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Sparkles" size={20} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-heading-sm font-heading font-semibold text-foreground">
              AI Question Generation
            </h3>
            <p className="text-body-sm text-muted-foreground">
              Generate questions automatically using AI
            </p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <Input
          label="Topic"
          type="text"
          placeholder="e.g., Addition and Subtraction, Photosynthesis, World War II"
          value={generationSettings?.topic}
          onChange={(e) => handleSettingChange('topic', e?.target?.value)}
          required
          description="Describe the specific topic you want questions about"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Subject"
            placeholder="Select subject"
            options={subjectOptions}
            value={generationSettings?.subject}
            onChange={(value) => handleSettingChange('subject', value)}
            required
          />

          <Select
            label="Key Stage"
            placeholder="Select key stage"
            options={keyStageOptions}
            value={generationSettings?.keyStage}
            onChange={(value) => handleSettingChange('keyStage', value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Number of Questions"
            options={questionCountOptions}
            value={generationSettings?.questionCount}
            onChange={(value) => handleSettingChange('questionCount', value)}
          />

          <Select
            label="Difficulty"
            options={difficultyOptions}
            value={generationSettings?.difficulty}
            onChange={(value) => handleSettingChange('difficulty', value)}
          />
        </div>

        <div className="space-y-3">
          <label className="text-body-sm font-medium text-foreground">Question Types</label>
          <div className="space-y-2">
            {questionTypeOptions?.map((type) => (
              <label key={type?.value} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={generationSettings?.questionTypes?.includes(type?.value)}
                  onChange={(e) => handleQuestionTypeChange(type?.value, e?.target?.checked)}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-body-sm text-foreground">{type?.label}</span>
              </label>
            ))}
          </div>
        </div>

        <Button
          variant="default"
          onClick={handleGenerate}
          disabled={!isFormValid() || isGenerating}
          loading={isGenerating}
          iconName="Sparkles"
          iconPosition="left"
          iconSize={16}
          fullWidth
        >
          Generate Questions
        </Button>
      </div>
    </div>
  );
};

export default AIGenerationPanel;