import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import QuizSettingsPanel from './components/QuizSettingsPanel';
import QuestionBuilder from './components/QuestionBuilder';
import AIGenerationPanel from './components/AIGenerationPanel';
import BulkUploadPanel from './components/BulkUploadPanel';
import QuestionBankPanel from './components/QuestionBankPanel';

const QuizCreation = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('manual');
  const [quizSettings, setQuizSettings] = useState({
    title: '',
    subject: '',
    keyStage: '',
    difficulty: '',
    timeLimit: '',
    description: '',
    passingScore: '60',
    allowRetakes: true,
    shuffleQuestions: false,
    showResults: true
  });
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const creationTabs = [
    { id: 'manual', label: 'Manual Entry', icon: 'Edit3', description: 'Create questions manually' },
    { id: 'ai', label: 'AI Generation', icon: 'Sparkles', description: 'Generate with AI' },
    { id: 'upload', label: 'Bulk Upload', icon: 'Upload', description: 'Import from file' },
    { id: 'bank', label: 'Question Bank', icon: 'Database', description: 'Reuse existing questions' }
  ];

  const handleSettingsChange = (newSettings) => {
    setQuizSettings(newSettings);
  };

  const handleAddQuestion = (question) => {
    setQuestions(prev => [...prev, question]);
  };

  const handleDeleteQuestion = (questionId) => {
    setQuestions(prev => prev?.filter(q => q?.id !== questionId));
  };

  const handleQuestionsChange = (newQuestions) => {
    setQuestions(newQuestions);
  };

  const handleReorderQuestions = (reorderedQuestions) => {
    setQuestions(reorderedQuestions);
  };

  const handleToggleSidebar = () => {
    // Handle sidebar toggle logic
  };

  const handleGenerateQuestions = (generatedQuestions) => {
    setQuestions(prev => [...prev, ...generatedQuestions]);
  };

  const handleQuestionsImport = (importedQuestions) => {
    setQuestions(prev => [...prev, ...importedQuestions]);
  };

  const handleAddFromBank = (bankQuestions) => {
    setQuestions(prev => [...prev, ...bankQuestions]);
  };

  const handleSaveDraft = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Show success message or handle save
      console.log('Quiz saved as draft');
    }, 1000);
  };

  const handlePreview = () => {
    if (questions?.length === 0) {
      alert('Please add at least one question to preview the quiz.');
      return;
    }
    // Navigate to preview or open modal
    console.log('Preview quiz', { quizSettings, questions });
  };

  const handlePublish = async () => {
    if (!quizSettings?.title || !quizSettings?.subject || !quizSettings?.keyStage || questions?.length === 0) {
      alert('Please complete all required fields and add at least one question.');
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to success page or dashboard
      navigate('/class-management');
    }, 2000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'manual':
        return (
          <QuestionBuilder
            questions={questions}
            onQuestionsChange={handleQuestionsChange}
            onAddQuestion={handleAddQuestion}
            onDeleteQuestion={handleDeleteQuestion}
            onReorderQuestions={handleReorderQuestions}
          />
        );
      case 'ai':
        return (
          <AIGenerationPanel
            onGenerateQuestions={handleGenerateQuestions}
            isGenerating={isLoading}
          />
        );
      case 'upload':
        return (
          <BulkUploadPanel
            onQuestionsImport={handleQuestionsImport}
          />
        );
      case 'bank':
        return (
          <QuestionBankPanel
            onAddFromBank={handleAddFromBank}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="teacher" onToggleSidebar={handleToggleSidebar} />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Breadcrumb */}
          <BreadcrumbTrail className="mb-6" />

          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon name="PlusCircle" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-heading-lg font-heading font-bold text-foreground">
                  Create New Quiz
                </h1>
                <p className="text-body-md text-muted-foreground">
                  Build comprehensive assessments aligned to UK National Curriculum standards
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center space-x-6 text-body-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} />
                <span>{questions?.length} question{questions?.length !== 1 ? 's' : ''} added</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} />
                <span>
                  {quizSettings?.timeLimit 
                    ? `${quizSettings?.timeLimit} min${quizSettings?.timeLimit !== '1' ? 's' : ''} limit`
                    : 'No time limit set'
                  }
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Target" size={16} />
                <span>{quizSettings?.passingScore}% passing score</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Settings Panel - Left Sidebar */}
            <div className="lg:col-span-4">
              <QuizSettingsPanel
                quizSettings={quizSettings}
                onSettingsChange={handleSettingsChange}
                onSaveDraft={handleSaveDraft}
                onPreview={handlePreview}
                onPublish={handlePublish}
                isLoading={isLoading}
              />
            </div>

            {/* Question Builder - Main Area */}
            <div className="lg:col-span-8">
              <div className="bg-card border border-border rounded-lg shadow-educational">
                {/* Tab Navigation */}
                <div className="border-b border-border">
                  <nav className="flex">
                    {creationTabs?.map((tab) => (
                      <button
                        key={tab?.id}
                        onClick={() => setActiveTab(tab?.id)}
                        className={`
                          flex-1 flex flex-col items-center space-y-2 py-4 px-3 text-center transition-smooth
                          ${activeTab === tab?.id
                            ? 'bg-primary/5 border-b-2 border-primary text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                          }
                        `}
                      >
                        <Icon name={tab?.icon} size={20} />
                        <div>
                          <div className="text-body-sm font-medium">{tab?.label}</div>
                          <div className="text-caption hidden sm:block">{tab?.description}</div>
                        </div>
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  {renderTabContent()}
                </div>
              </div>

              {/* Mobile Actions */}
              <div className="lg:hidden mt-6 space-y-3">
                <Button
                  variant="default"
                  onClick={handlePublish}
                  disabled={!quizSettings?.title || !quizSettings?.subject || !quizSettings?.keyStage || questions?.length === 0 || isLoading}
                  loading={isLoading}
                  iconName="Send"
                  iconPosition="left"
                  iconSize={16}
                  fullWidth
                >
                  Publish Quiz
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    onClick={handlePreview}
                    disabled={questions?.length === 0}
                    iconName="Eye"
                    iconPosition="left"
                    iconSize={16}
                    fullWidth
                  >
                    Preview
                  </Button>

                  <Button
                    variant="ghost"
                    onClick={handleSaveDraft}
                    disabled={!quizSettings?.title}
                    iconName="Save"
                    iconPosition="left"
                    iconSize={16}
                    fullWidth
                  >
                    Save Draft
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizCreation;