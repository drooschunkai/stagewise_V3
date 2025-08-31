import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';



const QuestionDisplay = ({ 
  question, 
  currentAnswer, 
  onAnswerChange, 
  onFlag,
  isFlagged = false 
}) => {
  const renderMultipleChoice = () => (
    <div className="space-y-3">
      {question?.options?.map((option, index) => (
        <label
          key={index}
          className="flex items-start space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-smooth group"
        >
          <input
            type="radio"
            name={`question-${question?.id}`}
            value={option?.value}
            checked={currentAnswer === option?.value}
            onChange={(e) => onAnswerChange(e?.target?.value)}
            className="mt-1 w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
          />
          <div className="flex-1">
            <span className="text-body-md text-foreground group-hover:text-primary transition-smooth">
              {option?.label}
            </span>
            {option?.description && (
              <p className="text-body-sm text-muted-foreground mt-1">
                {option?.description}
              </p>
            )}
          </div>
        </label>
      ))}
    </div>
  );

  const renderTrueFalse = () => (
    <div className="space-y-3">
      {['true', 'false']?.map((value) => (
        <label
          key={value}
          className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-smooth group"
        >
          <input
            type="radio"
            name={`question-${question?.id}`}
            value={value}
            checked={currentAnswer === value}
            onChange={(e) => onAnswerChange(e?.target?.value)}
            className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
          />
          <span className="text-body-md text-foreground group-hover:text-primary transition-smooth capitalize">
            {value}
          </span>
        </label>
      ))}
    </div>
  );

  const renderShortAnswer = () => (
    <div className="space-y-2">
      <textarea
        value={currentAnswer || ''}
        onChange={(e) => onAnswerChange(e?.target?.value)}
        placeholder="Type your answer here..."
        className="w-full min-h-32 p-4 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
        maxLength={question?.maxLength || 500}
      />
      <div className="flex justify-between items-center text-caption text-muted-foreground">
        <span>Be clear and concise in your answer</span>
        <span>
          {(currentAnswer || '')?.length}/{question?.maxLength || 500}
        </span>
      </div>
    </div>
  );

  const renderDragAndDrop = () => {
    const availableItems = question?.items || [];
    const dropZones = question?.dropZones || [];
    const answers = currentAnswer || {};

    return (
      <div className="space-y-6">
        {/* Available Items */}
        <div className="bg-muted/30 p-4 rounded-lg">
          <h4 className="text-body-sm font-medium text-foreground mb-3">
            Drag items from here:
          </h4>
          <div className="flex flex-wrap gap-2">
            {availableItems?.map((item, index) => (
              <div
                key={index}
                draggable
                onDragStart={(e) => e?.dataTransfer?.setData('text/plain', item?.id)}
                className="px-3 py-2 bg-card border border-border rounded-md cursor-move hover:shadow-educational transition-smooth select-none"
              >
                {item?.label}
              </div>
            ))}
          </div>
        </div>
        {/* Drop Zones */}
        <div className="space-y-4">
          {dropZones?.map((zone, index) => (
            <div
              key={index}
              onDragOver={(e) => e?.preventDefault()}
              onDrop={(e) => {
                e?.preventDefault();
                const itemId = e?.dataTransfer?.getData('text/plain');
                const newAnswers = { ...answers, [zone?.id]: itemId };
                onAnswerChange(newAnswers);
              }}
              className="min-h-16 p-4 border-2 border-dashed border-border rounded-lg bg-muted/20 hover:border-primary hover:bg-primary/5 transition-smooth"
            >
              <div className="text-body-sm font-medium text-foreground mb-2">
                {zone?.label}
              </div>
              {answers?.[zone?.id] && (
                <div className="inline-block px-3 py-1 bg-primary text-primary-foreground rounded-md text-body-sm">
                  {availableItems?.find(item => item?.id === answers?.[zone?.id])?.label}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderQuestion = () => {
    switch (question?.type) {
      case 'multiple-choice':
        return renderMultipleChoice();
      case 'true-false':
        return renderTrueFalse();
      case 'short-answer':
        return renderShortAnswer();
      case 'drag-and-drop':
        return renderDragAndDrop();
      default:
        return <div className="text-muted-foreground">Unsupported question type</div>;
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-educational p-6 md:p-8">
      {/* Question Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-body-sm font-medium text-primary">
              Question {question?.number}
            </span>
            <span className="text-body-sm text-muted-foreground">
              • {question?.subject} • {question?.keyStage}
            </span>
          </div>
          <h2 className="text-heading-md font-heading font-medium text-foreground leading-relaxed">
            {question?.text}
          </h2>
          {question?.description && (
            <p className="text-body-md text-muted-foreground mt-2">
              {question?.description}
            </p>
          )}
        </div>
        
        <Button
          variant={isFlagged ? "warning" : "ghost"}
          size="sm"
          onClick={() => onFlag(question?.id)}
          iconName="Flag"
          iconSize={16}
          className="ml-4 flex-shrink-0"
        >
          {isFlagged ? 'Flagged' : 'Flag'}
        </Button>
      </div>
      {/* Question Content */}
      <div className="mb-6">
        {renderQuestion()}
      </div>
      {/* Question Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-caption text-muted-foreground">
          <span>Difficulty: {question?.difficulty}</span>
          <span>Points: {question?.points}</span>
        </div>
        
        {currentAnswer && (
          <div className="flex items-center space-x-2 text-success">
            <Icon name="CheckCircle" size={16} />
            <span className="text-body-sm font-medium">Answered</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionDisplay;