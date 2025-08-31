import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionDisplay from './components/QuestionDisplay';
import QuizNavigation from './components/QuizNavigation';
import QuizHeader from './components/QuizHeader';
import QuizOverviewModal from './components/QuizOverviewModal';
import SubmitConfirmationModal from './components/SubmitConfirmationModal';

const QuizTakingInterface = () => {
  const navigate = useNavigate();
  
  // Quiz state
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});
  const [flaggedQuestions, setFlaggedQuestions] = useState([]);
  const [timeRemaining, setTimeRemaining] = useState(3600); // 60 minutes
  const [showQuestionGrid, setShowQuestionGrid] = useState(false);
  const [showOverviewModal, setShowOverviewModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock quiz data
  const quizData = {
    id: 'quiz-001',
    title: 'Mathematics Assessment - Year 7',
    subject: 'Mathematics',
    keyStage: 'Key Stage 3',
    duration: 3600,
    totalQuestions: 15,
    questions: [
      {
        id: 'q1',
        number: 1,
        type: 'multiple-choice',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Easy',
        points: 2,
        text: 'What is the result of 15 + 27?',
        description: 'Calculate the sum of these two numbers.',
        options: [
          { value: 'a', label: '42' },
          { value: 'b', label: '41' },
          { value: 'c', label: '43' },
          { value: 'd', label: '40' }
        ]
      },
      {
        id: 'q2',
        number: 2,
        type: 'true-false',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Easy',
        points: 1,
        text: 'A triangle has four sides.',
        description: 'Determine if this statement is true or false.'
      },
      {
        id: 'q3',
        number: 3,
        type: 'short-answer',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Medium',
        points: 3,
        text: 'Explain the difference between a prime number and a composite number.',
        description: 'Provide a clear explanation with examples.',
        maxLength: 200
      },
      {
        id: 'q4',
        number: 4,
        type: 'multiple-choice',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Medium',
        points: 2,
        text: 'Which of the following is equivalent to 3/4?',
        options: [
          { value: 'a', label: '0.75' },
          { value: 'b', label: '0.34' },
          { value: 'c', label: '0.43' },
          { value: 'd', label: '0.73' }
        ]
      },
      {
        id: 'q5',
        number: 5,
        type: 'drag-and-drop',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Hard',
        points: 4,
        text: 'Match each fraction to its decimal equivalent.',
        description: 'Drag the fractions to their correct decimal values.',
        items: [
          { id: 'frac1', label: '1/2' },
          { id: 'frac2', label: '1/4' },
          { id: 'frac3', label: '3/4' },
          { id: 'frac4', label: '1/5' }
        ],
        dropZones: [
          { id: 'dec1', label: '0.5' },
          { id: 'dec2', label: '0.25' },
          { id: 'dec3', label: '0.75' },
          { id: 'dec4', label: '0.2' }
        ]
      },
      {
        id: 'q6',
        number: 6,
        type: 'multiple-choice',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Easy',
        points: 2,
        text: 'What is 8 × 7?',
        options: [
          { value: 'a', label: '54' },
          { value: 'b', label: '56' },
          { value: 'c', label: '58' },
          { value: 'd', label: '52' }
        ]
      },
      {
        id: 'q7',
        number: 7,
        type: 'true-false',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Medium',
        points: 1,
        text: 'The sum of angles in any triangle is always 180 degrees.',
        description: 'Consider the fundamental property of triangles.'
      },
      {
        id: 'q8',
        number: 8,
        type: 'short-answer',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Hard',
        points: 5,
        text: 'Solve for x: 2x + 5 = 17',
        description: 'Show your working steps clearly.',
        maxLength: 150
      },
      {
        id: 'q9',
        number: 9,
        type: 'multiple-choice',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Medium',
        points: 2,
        text: 'What is the area of a rectangle with length 8cm and width 5cm?',
        options: [
          { value: 'a', label: '40 cm²' },
          { value: 'b', label: '26 cm²' },
          { value: 'c', label: '13 cm²' },
          { value: 'd', label: '80 cm²' }
        ]
      },
      {
        id: 'q10',
        number: 10,
        type: 'true-false',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Easy',
        points: 1,
        text: 'Zero is a positive number.',
        description: 'Think about the classification of numbers.'
      },
      {
        id: 'q11',
        number: 11,
        type: 'multiple-choice',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Hard',
        points: 3,
        text: 'Which of the following is a prime number?',
        options: [
          { value: 'a', label: '21' },
          { value: 'b', label: '23' },
          { value: 'c', label: '25' },
          { value: 'd', label: '27' }
        ]
      },
      {
        id: 'q12',
        number: 12,
        type: 'short-answer',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Medium',
        points: 3,
        text: 'Calculate the perimeter of a square with side length 6cm.',
        description: 'Show your calculation.',
        maxLength: 100
      },
      {
        id: 'q13',
        number: 13,
        type: 'multiple-choice',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Easy',
        points: 2,
        text: 'What is 100 ÷ 4?',
        options: [
          { value: 'a', label: '20' },
          { value: 'b', label: '25' },
          { value: 'c', label: '30' },
          { value: 'd', label: '35' }
        ]
      },
      {
        id: 'q14',
        number: 14,
        type: 'true-false',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Medium',
        points: 1,
        text: 'A parallelogram has two pairs of parallel sides.',
        description: 'Consider the properties of parallelograms.'
      },
      {
        id: 'q15',
        number: 15,
        type: 'short-answer',
        subject: 'Mathematics',
        keyStage: 'KS3',
        difficulty: 'Hard',
        points: 4,
        text: 'If a circle has a radius of 5cm, what is its circumference? (Use π = 3.14)',
        description: 'Use the formula for circumference and show your working.',
        maxLength: 150
      }
    ]
  };

  // Timer effect
  useEffect(() => {
    if (timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      // Auto-submit when time runs out
      handleSubmitQuiz();
    }
  }, [timeRemaining]);

  // Auto-save answers
  useEffect(() => {
    const saveAnswers = () => {
      localStorage.setItem('quiz-answers', JSON.stringify(answers));
      localStorage.setItem('quiz-flagged', JSON.stringify(flaggedQuestions));
    };
    
    const timer = setTimeout(saveAnswers, 1000);
    return () => clearTimeout(timer);
  }, [answers, flaggedQuestions]);

  // Load saved answers on mount
  useEffect(() => {
    const savedAnswers = localStorage.getItem('quiz-answers');
    const savedFlagged = localStorage.getItem('quiz-flagged');
    
    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }
    if (savedFlagged) {
      setFlaggedQuestions(JSON.parse(savedFlagged));
    }
  }, []);

  const currentQuestionData = quizData?.questions?.[currentQuestion - 1];
  const answeredQuestions = Object.keys(answers)?.map(id => 
    quizData?.questions?.findIndex(q => q?.id === id) + 1
  );

  const handleAnswerChange = useCallback((answer) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionData?.id]: answer
    }));
  }, [currentQuestionData?.id]);

  const handleFlag = useCallback((questionId) => {
    setFlaggedQuestions(prev => {
      const questionNumber = quizData?.questions?.findIndex(q => q?.id === questionId) + 1;
      if (prev?.includes(questionNumber)) {
        return prev?.filter(num => num !== questionNumber);
      } else {
        return [...prev, questionNumber];
      }
    });
  }, []);

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizData?.totalQuestions) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handleQuestionSelect = (questionNumber) => {
    setCurrentQuestion(questionNumber);
    setShowQuestionGrid(false);
  };

  const handleSubmitQuiz = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear saved data
      localStorage.removeItem('quiz-answers');
      localStorage.removeItem('quiz-flagged');
      
      // Navigate to results or dashboard
      navigate('/student-dashboard', { 
        state: { 
          message: 'Quiz submitted successfully!',
          quizTitle: quizData?.title,
          score: Object.keys(answers)?.length
        }
      });
    } catch (error) {
      console.error('Error submitting quiz:', error);
    } finally {
      setIsSubmitting(false);
      setShowSubmitModal(false);
    }
  };

  const handleSubmitClick = () => {
    setShowSubmitModal(true);
  };

  const handleOverviewClick = () => {
    setShowOverviewModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Quiz Header */}
      <QuizHeader
        quizTitle={quizData?.title}
        timeRemaining={timeRemaining}
        onSubmit={handleSubmitClick}
        onOverview={handleOverviewClick}
        totalQuestions={quizData?.totalQuestions}
        answeredCount={Object.keys(answers)?.length}
      />
      {/* Main Content */}
      <main className="pt-16 pb-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto py-6">
          <QuestionDisplay
            question={currentQuestionData}
            currentAnswer={answers?.[currentQuestionData?.id]}
            onAnswerChange={handleAnswerChange}
            onFlag={handleFlag}
            isFlagged={flaggedQuestions?.includes(currentQuestion)}
          />
        </div>
      </main>
      {/* Quiz Navigation */}
      <div className="fixed bottom-0 left-0 right-0">
        <QuizNavigation
          currentQuestion={currentQuestion}
          totalQuestions={quizData?.totalQuestions}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onQuestionSelect={handleQuestionSelect}
          answeredQuestions={answeredQuestions}
          flaggedQuestions={flaggedQuestions}
          showQuestionGrid={showQuestionGrid}
          onToggleQuestionGrid={() => setShowQuestionGrid(!showQuestionGrid)}
        />
      </div>
      {/* Modals */}
      <QuizOverviewModal
        isOpen={showOverviewModal}
        onClose={() => setShowOverviewModal(false)}
        questions={quizData?.questions}
        answers={answers}
        flaggedQuestions={flaggedQuestions}
        onQuestionSelect={handleQuestionSelect}
        onSubmit={handleSubmitClick}
      />
      <SubmitConfirmationModal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        onConfirm={handleSubmitQuiz}
        totalQuestions={quizData?.totalQuestions}
        answeredCount={Object.keys(answers)?.length}
        timeRemaining={timeRemaining}
      />
      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-1200 bg-black/50 flex items-center justify-center">
          <div className="bg-card rounded-lg p-6 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-body-md text-foreground">Submitting your quiz...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizTakingInterface;