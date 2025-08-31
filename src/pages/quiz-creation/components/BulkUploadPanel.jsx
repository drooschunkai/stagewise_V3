import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkUploadPanel = ({ onQuestionsImport }) => {
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
  const [uploadedFile, setUploadedFile] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);
  const [previewData, setPreviewData] = useState([]);
  const fileInputRef = useRef(null);

  const supportedFormats = [
    { extension: '.csv', description: 'Comma-separated values' },
    { extension: '.xlsx', description: 'Excel spreadsheet' },
    { extension: '.xls', description: 'Excel 97-2003' }
  ];

  const sampleData = [
    {
      question: "What is 2 + 2?",
      type: "multiple-choice",
      option_a: "3",
      option_b: "4",
      option_c: "5",
      option_d: "6",
      correct_answer: "B",
      explanation: "2 + 2 equals 4",
      points: "1",
      difficulty: "easy"
    },
    {
      question: "The capital of France is Paris.",
      type: "true-false",
      correct_answer: "true",
      explanation: "Paris is indeed the capital city of France",
      points: "1",
      difficulty: "easy"
    }
  ];

  const handleFileSelect = (event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadStatus('idle');
      setValidationErrors([]);
      setPreviewData([]);
    }
  };

  const handleDragOver = (event) => {
    event?.preventDefault();
  };

  const handleDrop = (event) => {
    event?.preventDefault();
    const file = event?.dataTransfer?.files?.[0];
    if (file) {
      setUploadedFile(file);
      setUploadStatus('idle');
      setValidationErrors([]);
      setPreviewData([]);
    }
  };

  const validateAndProcessFile = () => {
    if (!uploadedFile) return;

    setUploadStatus('uploading');
    
    // Simulate file processing
    setTimeout(() => {
      // Mock validation results
      const mockErrors = [];
      const mockPreviewData = [
        {
          row: 1,
          question: "What is the largest planet in our solar system?",
          type: "multiple-choice",
          options: ["Earth", "Jupiter", "Saturn", "Mars"],
          correctAnswer: "Jupiter",
          points: 1,
          difficulty: "medium",
          status: "valid"
        },
        {
          row: 2,
          question: "Water boils at 100°C at sea level.",
          type: "true-false",
          correctAnswer: "true",
          points: 1,
          difficulty: "easy",
          status: "valid"
        },
        {
          row: 3,
          question: "What is the chemical symbol for gold?",
          type: "short-answer",
          correctAnswer: "Au",
          points: 2,
          difficulty: "hard",
          status: "warning",
          warning: "Consider providing multiple acceptable answers"
        }
      ];

      // Simulate some validation errors
      if (uploadedFile?.name?.includes('error')) {
        mockErrors?.push({
          row: 4,
          field: "correct_answer",
          message: "Invalid correct answer format"
        });
        mockErrors?.push({
          row: 5,
          field: "question",
          message: "Question text is required"
        });
      }

      setValidationErrors(mockErrors);
      setPreviewData(mockPreviewData);
      setUploadStatus(mockErrors?.length > 0 ? 'error' : 'success');
    }, 2000);
  };

  const handleImportQuestions = () => {
    const validQuestions = previewData?.filter(item => item?.status === 'valid' || item?.status === 'warning')?.map(item => ({
        id: Date.now() + Math.random(),
        type: item?.type,
        question: item?.question,
        options: item?.options || [],
        correctAnswer: item?.correctAnswer,
        explanation: item?.explanation || '',
        points: item?.points,
        difficulty: item?.difficulty
      }));

    onQuestionsImport(validQuestions);
    
    // Reset state
    setUploadedFile(null);
    setPreviewData([]);
    setValidationErrors([]);
    setUploadStatus('idle');
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  };

  const downloadTemplate = () => {
    const csvContent = [
      'question,type,option_a,option_b,option_c,option_d,correct_answer,explanation,points,difficulty',
      '"What is 2 + 2?",multiple-choice,3,4,5,6,B,"2 + 2 equals 4",1,easy',
      '"The capital of France is Paris.",true-false,,,,,true,"Paris is the capital of France",1,easy',
      '"What is the chemical symbol for water?",short-answer,,,,,H2O,"Water is H2O",1,medium'
    ]?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quiz_template.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-educational">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Upload" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-heading-sm font-heading font-semibold text-foreground">
              Bulk Upload Questions
            </h3>
            <p className="text-body-sm text-muted-foreground">
              Import questions from CSV or Excel files
            </p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {/* File Upload Area */}
        <div
          className={`
            border-2 border-dashed rounded-lg p-8 text-center transition-smooth
            ${uploadedFile 
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/30'
            }
          `}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileSelect}
            className="hidden"
          />

          {uploadedFile ? (
            <div className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Icon name="FileText" size={24} className="text-primary" />
              </div>
              <div>
                <p className="text-body-md font-medium text-foreground">{uploadedFile?.name}</p>
                <p className="text-body-sm text-muted-foreground">
                  {(uploadedFile?.size / 1024)?.toFixed(1)} KB
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef?.current?.click()}
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={16}
              >
                Choose Different File
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mx-auto">
                <Icon name="Upload" size={24} className="text-muted-foreground" />
              </div>
              <div>
                <p className="text-body-md font-medium text-foreground mb-2">
                  Drop your file here or click to browse
                </p>
                <p className="text-body-sm text-muted-foreground">
                  Supports CSV, Excel (.xlsx, .xls) files up to 10MB
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => fileInputRef?.current?.click()}
                iconName="FolderOpen"
                iconPosition="left"
                iconSize={16}
              >
                Choose File
              </Button>
            </div>
          )}
        </div>

        {/* Supported Formats */}
        <div className="bg-muted/30 rounded-lg p-4">
          <h4 className="text-body-sm font-medium text-foreground mb-3">Supported Formats</h4>
          <div className="space-y-2">
            {supportedFormats?.map((format, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Icon name="FileText" size={16} className="text-muted-foreground" />
                <span className="text-body-sm text-foreground font-mono">{format?.extension}</span>
                <span className="text-body-sm text-muted-foreground">{format?.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Template Download */}
        <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
          <div>
            <h4 className="text-body-sm font-medium text-foreground">Need a template?</h4>
            <p className="text-body-sm text-muted-foreground">
              Download our CSV template with sample questions
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={downloadTemplate}
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Download Template
          </Button>
        </div>

        {/* Process File Button */}
        {uploadedFile && uploadStatus === 'idle' && (
          <Button
            variant="default"
            onClick={validateAndProcessFile}
            iconName="CheckCircle"
            iconPosition="left"
            iconSize={16}
            fullWidth
          >
            Validate & Preview Questions
          </Button>
        )}

        {/* Processing Status */}
        {uploadStatus === 'uploading' && (
          <div className="flex items-center justify-center space-x-3 p-6">
            <div className="animate-spin">
              <Icon name="Loader2" size={20} className="text-primary" />
            </div>
            <span className="text-body-sm text-foreground">Processing file...</span>
          </div>
        )}

        {/* Validation Errors */}
        {validationErrors?.length > 0 && (
          <div className="bg-error/5 border border-error/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="AlertCircle" size={16} className="text-error" />
              <h4 className="text-body-sm font-medium text-error">
                Validation Errors ({validationErrors?.length})
              </h4>
            </div>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {validationErrors?.map((error, index) => (
                <div key={index} className="text-body-sm text-error">
                  Row {error?.row}, {error?.field}: {error?.message}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Preview Data */}
        {previewData?.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-body-md font-medium text-foreground">
                Preview ({previewData?.length} questions)
              </h4>
              {uploadStatus === 'success' && (
                <Button
                  variant="default"
                  onClick={handleImportQuestions}
                  iconName="Check"
                  iconPosition="left"
                  iconSize={16}
                >
                  Import Questions
                </Button>
              )}
            </div>

            <div className="max-h-64 overflow-y-auto space-y-3">
              {previewData?.map((item, index) => (
                <div
                  key={index}
                  className={`
                    p-4 rounded-lg border
                    ${item?.status === 'valid' ? 'bg-success/5 border-success/20' :
                      item?.status === 'warning'? 'bg-warning/5 border-warning/20' : 'bg-error/5 border-error/20'
                    }
                  `}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-body-sm font-medium text-foreground">
                      Row {item?.row}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className={`
                        px-2 py-1 text-caption rounded-md
                        ${item?.status === 'valid' ? 'bg-success/10 text-success' :
                          item?.status === 'warning'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                        }
                      `}>
                        {item?.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-body-sm text-foreground mb-1">{item?.question}</p>
                  <div className="flex items-center space-x-4 text-caption text-muted-foreground">
                    <span>{item?.type}</span>
                    <span>{item?.points} point{item?.points !== 1 ? 's' : ''}</span>
                    <span>{item?.difficulty}</span>
                  </div>
                  {item?.warning && (
                    <p className="text-body-sm text-warning mt-2">{item?.warning}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkUploadPanel;