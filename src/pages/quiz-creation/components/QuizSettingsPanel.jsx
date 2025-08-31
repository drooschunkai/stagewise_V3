import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const QuizSettingsPanel = ({ 
  quizSettings, 
  onSettingsChange, 
  onSaveDraft,
  onPreview,
  onPublish,
  isLoading = false 
}) => {
  const [settings, setSettings] = useState({
    title: '',
    subject: '',
    keyStage: '',
    difficulty: '',
    timeLimit: '',
    description: '',
    passingScore: '60',
    allowRetakes: true,
    shuffleQuestions: false,
    showResults: true,
    ...quizSettings
  });

  const subjectOptions = [
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'english', label: 'English Language' },
    { value: 'science', label: 'Science' },
    { value: 'history', label: 'History' },
    { value: 'geography', label: 'Geography' },
    { value: 'art', label: 'Art & Design' },
    { value: 'pe', label: 'Physical Education' },
    { value: 'music', label: 'Music' },
    { value: 'computing', label: 'Computing' }
  ];

  const keyStageOptions = [
    { value: 'ks1', label: 'Key Stage 1 (Ages 5-7)' },
    { value: 'ks2', label: 'Key Stage 2 (Ages 7-11)' },
    { value: 'ks3', label: 'Key Stage 3 (Ages 11-14)' },
    { value: 'ks4', label: 'Key Stage 4 (Ages 14-16)' }
  ];

  const difficultyOptions = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
    { value: 'mixed', label: 'Mixed Difficulty' }
  ];

  const timeLimitOptions = [
    { value: '15', label: '15 minutes' },
    { value: '30', label: '30 minutes' },
    { value: '45', label: '45 minutes' },
    { value: '60', label: '1 hour' },
    { value: '90', label: '1.5 hours' },
    { value: '120', label: '2 hours' },
    { value: 'unlimited', label: 'No time limit' }
  ];

  const handleInputChange = (field, value) => {
    const updatedSettings = { ...settings, [field]: value };
    setSettings(updatedSettings);
    onSettingsChange(updatedSettings);
  };

  const handleCheckboxChange = (field, checked) => {
    const updatedSettings = { ...settings, [field]: checked };
    setSettings(updatedSettings);
    onSettingsChange(updatedSettings);
  };

  const isFormValid = () => {
    return settings?.title && settings?.subject && settings?.keyStage && settings?.difficulty;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-educational h-fit sticky top-24">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-heading-sm font-heading font-semibold text-foreground">
              Quiz Settings
            </h2>
            <p className="text-body-sm text-muted-foreground">
              Configure your quiz parameters
            </p>
          </div>
        </div>
      </div>
      {/* Settings Form */}
      <div className="p-6 space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-body-md font-medium text-foreground">Basic Information</h3>
          
          <Input
            label="Quiz Title"
            type="text"
            placeholder="Enter quiz title"
            value={settings?.title}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            required
            className="w-full"
          />

          <Select
            label="Subject"
            placeholder="Select subject"
            options={subjectOptions}
            value={settings?.subject}
            onChange={(value) => handleInputChange('subject', value)}
            required
            className="w-full"
          />

          <Select
            label="Key Stage"
            placeholder="Select key stage"
            options={keyStageOptions}
            value={settings?.keyStage}
            onChange={(value) => handleInputChange('keyStage', value)}
            required
            className="w-full"
          />

          <Select
            label="Difficulty Level"
            placeholder="Select difficulty"
            options={difficultyOptions}
            value={settings?.difficulty}
            onChange={(value) => handleInputChange('difficulty', value)}
            required
            className="w-full"
          />
        </div>

        {/* Quiz Configuration */}
        <div className="space-y-4">
          <h3 className="text-body-md font-medium text-foreground">Configuration</h3>
          
          <Select
            label="Time Limit"
            placeholder="Select time limit"
            options={timeLimitOptions}
            value={settings?.timeLimit}
            onChange={(value) => handleInputChange('timeLimit', value)}
            className="w-full"
          />

          <Input
            label="Passing Score (%)"
            type="number"
            placeholder="60"
            value={settings?.passingScore}
            onChange={(e) => handleInputChange('passingScore', e?.target?.value)}
            min="0"
            max="100"
            className="w-full"
          />

          <Input
            label="Description (Optional)"
            type="text"
            placeholder="Brief description of the quiz"
            value={settings?.description}
            onChange={(e) => handleInputChange('description', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Quiz Options */}
        <div className="space-y-4">
          <h3 className="text-body-md font-medium text-foreground">Options</h3>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings?.allowRetakes}
                onChange={(e) => handleCheckboxChange('allowRetakes', e?.target?.checked)}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-body-sm text-foreground">Allow retakes</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings?.shuffleQuestions}
                onChange={(e) => handleCheckboxChange('shuffleQuestions', e?.target?.checked)}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-body-sm text-foreground">Shuffle questions</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings?.showResults}
                onChange={(e) => handleCheckboxChange('showResults', e?.target?.checked)}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-body-sm text-foreground">Show results immediately</span>
            </label>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="p-6 border-t border-border space-y-3">
        <Button
          variant="default"
          onClick={onPublish}
          disabled={!isFormValid() || isLoading}
          loading={isLoading}
          iconName="Send"
          iconPosition="left"
          iconSize={16}
          fullWidth
        >
          Publish Quiz
        </Button>

        <Button
          variant="outline"
          onClick={onPreview}
          disabled={!isFormValid()}
          iconName="Eye"
          iconPosition="left"
          iconSize={16}
          fullWidth
        >
          Preview Quiz
        </Button>

        <Button
          variant="ghost"
          onClick={onSaveDraft}
          disabled={!settings?.title}
          iconName="Save"
          iconPosition="left"
          iconSize={16}
          fullWidth
        >
          Save Draft
        </Button>
      </div>
    </div>
  );
};

export default QuizSettingsPanel;