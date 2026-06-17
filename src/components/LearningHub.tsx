import React, { useState } from 'react';
import { BookOpen, HelpCircle, Award, XCircle, ChevronRight, Play } from 'lucide-react';

interface Course {
  title: string;
  category: string;
  duration: string;
  difficulty: string;
  summary: string;
  concept: string;
  color: string;
}

interface Question {
  text: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const LearningHub: React.FC = () => {
  const [activeCourseIndex, setActiveCourseIndex] = useState<number>(0);
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  // Expression helper for the quiz companion robot
  const getExpressionClass = () => {
    if (!quizStarted) return { eye: '', mouth: '' };
    if (quizSubmitted) {
      return score === 3 // perfect score
        ? { eye: 'quiz-eye-happy', mouth: 'quiz-mouth-happy' }
        : { eye: 'quiz-eye-sad', mouth: 'quiz-mouth-sad' };
    }
    if (showExplanation) {
      const isCorrect = selectedOption === quizQuestions[currentQuestionIndex].correct;
      return isCorrect
        ? { eye: 'quiz-eye-happy', mouth: 'quiz-mouth-happy' }
        : { eye: 'quiz-eye-sad', mouth: 'quiz-mouth-sad' };
    }
    if (selectedOption !== null) {
      return { eye: 'quiz-eye-thinking', mouth: 'quiz-mouth-thinking' };
    }
    return { eye: '', mouth: '' };
  };

  const expression = getExpressionClass();

  const courses: Course[] = [
    {
      title: 'The Secret of Circuits',
      category: 'Electronics',
      duration: '5 min read',
      difficulty: 'Beginner',
      summary: 'Every robot is powered by electrical currents. Learn how electricity flow behaves like water through pipes, controlled by resistors, switches, and microcontrollers.',
      concept: 'Electric current needs a complete loop (a closed circuit) to flow from the positive pole (+) to the negative pole (-). A resistor acts like a narrow pipe, slowing down the current to protect delicate LEDs and sensors from burning out. Microcontrollers act as smart switches, turning loops on and off thousands of times a second!',
      color: 'var(--accent-cyan)'
    },
    {
      title: 'How Sensors Sense',
      category: 'Physics & Input',
      duration: '7 min read',
      difficulty: 'Intermediate',
      summary: 'How do machines "see" objects or stay on track? Discover the physics of infrared light reflection and ultrasonic sound wave bounces.',
      concept: 'An Ultrasonic Sonar sensor emits a high-frequency sound wave (above human hearing). When it hits a wall, it bounces back. By measuring the flight time and multiplying by the speed of sound, the robot knows the distance. Infrared sensors work differently: they emit light. Since white surfaces reflect light and black surfaces absorb it, sensors can follow dark lines by tracking reflections!',
      color: 'var(--accent-purple)'
    },
    {
      title: 'Actuators and Servo Torque',
      category: 'Mechanics',
      duration: '6 min read',
      difficulty: 'Advanced',
      summary: 'Explore mechanical motion. Understand how high-torque servo motors utilize internal potentiometers and gear reduction to hold precise angles.',
      concept: 'Standard DC motors spin continuously, but Servo Motors are designed for precision hinges. They contain a DC motor, a gear train to multiply strength (torque), and a sensor (potentiometer) that measures the shaft angle. By sending a control signal (PWM pulses), you tell the servo exactly what degree to turn to, and it holds that position tightly.',
      color: 'var(--accent-orange)'
    }
  ];

  const quizQuestions: Question[] = [
    {
      text: 'What does an Ultrasonic Sensor emit to measure the distance to a nearby wall?',
      options: [
        'A high-frequency sound wave (sonar bounce)',
        'An infrared light beam (photons)',
        'An electromagnetic radio frequency',
        'A laser radar sweep'
      ],
      correct: 0,
      explanation: 'Ultrasonic sensors emit high-frequency sound waves. The sensor calculates distance by measuring the time it takes for the echo to bounce back.'
    },
    {
      text: 'Why do we need a resistor in an LED circuit loop?',
      options: [
        'To increase the battery capacity',
        'To restrict current flow and protect the LED from burning out',
        'To speed up the flow of electrons',
        'To reverse the battery polarity'
      ],
      correct: 1,
      explanation: 'Resistors restrict the volume of electrical current (amperage). Without one, too much current flows through the LED, generating excess heat and destroying the element.'
    },
    {
      text: 'How does an Infrared (IR) line-tracking sensor distinguish a black line from white paper?',
      options: [
        'Black paper absorbs infrared light; white paper reflects it back',
        'Black paper is heavier and presses down on mechanical switches',
        'It senses the magnetic charge of the printer ink',
        'It uses sonar echoes to detect ink thickness'
      ],
      correct: 0,
      explanation: 'Infrared sensors measure reflection. White surfaces reflect most IR photons, while dark surfaces absorb the IR light, creating a low-signal readout.'
    }
  ];

  const handleOptionSelect = (optionIdx: number) => {
    if (showExplanation) return; // Can't change after checking
    setSelectedOption(optionIdx);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    
    if (selectedOption === quizQuestions[currentQuestionIndex].correct) {
      setScore(score + 1);
    }
    
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizSubmitted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizSubmitted(false);
    setShowExplanation(false);
    setQuizStarted(false);
  };

  const activeCourse = courses[activeCourseIndex];

  return (
    <div className="learning-container" style={{
      maxWidth: '1100px',
      margin: '0 auto'
    }}>
      <style>{`
        .learning-container {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 32px;
        }
        .course-nav-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          list-style: none;
        }
        .course-nav-item {
          width: 100%;
          padding: 18px;
          border-radius: 14px;
          border: 1px solid var(--border-glass);
          background: var(--bg-card);
          cursor: pointer;
          text-align: left;
          transition: all var(--transition-speed) var(--transition-ease);
        }
        .course-nav-item:hover {
          background: var(--bg-card-hover);
          transform: translateX(4px);
        }
        .course-nav-item.active {
          border-color: var(--theme-color);
          background: rgba(255,255,255,0.02);
          box-shadow: inset 4px 0 0 var(--theme-color);
        }
        .course-reader-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          min-height: 380px;
        }
        .quiz-panel {
          padding: 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          min-height: 480px;
        }
        .quiz-option-btn {
          width: 100%;
          padding: 12px 16px;
          border-radius: 10px;
          font-family: var(--font-body);
          font-size: 14px;
          text-align: left;
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .quiz-option-btn:hover:not(:disabled) {
          border-color: var(--accent-cyan);
          background: rgba(0, 240, 255, 0.03);
        }
        .quiz-option-btn.selected {
          border-color: var(--accent-cyan);
          background: rgba(0, 240, 255, 0.08);
          color: var(--accent-cyan);
        }
        .quiz-option-btn.correct-ans {
          border-color: var(--accent-green);
          background: rgba(16, 185, 129, 0.1);
          color: #a7f3d0;
        }
        .quiz-option-btn.incorrect-ans {
          border-color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
          color: #fca5a5;
        }
        @media (max-width: 900px) {
          .learning-container {
            grid-template-columns: 1fr;
          }
          .quiz-panel {
            min-height: auto;
          }
        }
      `}</style>

      {/* Left Column: Mini-Courses & Lesson Viewer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Course Directory Sidebar (rendered as top selectors) */}
        <ul className="course-nav-list">
          {courses.map((course, idx) => (
            <li key={idx}>
              <button
                className={`course-nav-item ${activeCourseIndex === idx ? 'active' : ''}`}
                onClick={() => setActiveCourseIndex(idx)}
                style={{ '--theme-color': course.color } as React.CSSProperties}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: course.color, textTransform: 'uppercase' }}>
                    {course.category}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {course.difficulty} • {course.duration}
                  </span>
                </div>
                <h4 style={{ fontSize: '16px', color: '#fff', fontWeight: 600 }}>{course.title}</h4>
                <p style={{ fontSize: '13px', marginTop: '4px', color: 'var(--text-secondary)' }}>{course.summary}</p>
              </button>
            </li>
          ))}
        </ul>

        {/* Selected Course Content Reader */}
        <div className="glass-panel course-reader-card" style={{
          borderLeft: `4px solid ${activeCourse.color}`
        }}>
          <div>
            <span style={{ fontSize: '12px', color: activeCourse.color, fontWeight: 600, textTransform: 'uppercase' }}>
              Lesson Material
            </span>
            <h2 style={{ fontSize: '28px', marginTop: '6px', color: 'var(--text-bright)' }}>{activeCourse.title}</h2>
          </div>

          <div style={{ fontSize: '15px', color: 'var(--text-primary)', lineHeight: '1.7', whiteSpace: 'pre-line' }}>
            {activeCourse.concept}
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-glass)', borderRadius: '12px', padding: '16px', marginTop: 'auto' }}>
            <BookOpen size={20} style={{ color: activeCourse.color, flexShrink: 0 }} />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Completed reading? Test your knowledge in the **STEM Challenge Quiz** on the right side panel.
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: STEM Challenge Quiz */}
      <div>
        <div className="glass-panel quiz-panel">
          {/* Expressive Robot Quiz Companion */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <div className="quiz-mascot-head">
              <div className="quiz-mascot-screen">
                <div className="quiz-mascot-eyes-container">
                  <div className={`quiz-mascot-eye-left ${expression.eye}`} />
                  <div className={`quiz-mascot-eye-right ${expression.eye}`} />
                </div>
                <div className={`quiz-mascot-mouth ${expression.mouth}`} />
              </div>
            </div>
          </div>

          {!quizStarted ? (
            // Quiz Start Screen
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', flexGrow: 1, padding: '10px 20px 20px', gap: '16px' }}>
              <HelpCircle size={48} className="glow-pulse" style={{ color: 'var(--accent-cyan)' }} />
              <div>
                <h3 style={{ fontSize: '20px', color: '#fff' }}>STEM Challenge Quiz</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                  Test your engineering knowledge. Pass the test (3/3 score) to award yourself the digital STEM Explorer badge!
                </p>
              </div>
              <button onClick={() => setQuizStarted(true)} className="btn btn-cyan" style={{ marginTop: '10px' }}>
                <Play size={14} /> Start Quiz
              </button>
            </div>
          ) : quizSubmitted ? (
            // Quiz Success Screen
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', flexGrow: 1, padding: '20px', gap: '20px' }}>
              {score === quizQuestions.length ? (
                <>
                  <Award size={64} className="glow-pulse" style={{ color: 'var(--accent-green)' }} />
                  <div>
                    <h3 style={{ fontSize: '22px', color: '#fff' }}>Perfect Score!</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                      Congratulations! You scored **{score}/{quizQuestions.length}** and successfully earned your **STEM Explorer Badge**!
                    </p>
                  </div>
                  
                  {/* Badge Display */}
                  <div className="glass-panel glow-pulse" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 20px',
                    border: '1px solid var(--accent-cyan)',
                    background: 'rgba(0, 240, 255, 0.05)',
                    borderRadius: '50px'
                  }}>
                    <Award size={18} style={{ color: 'var(--accent-cyan)' }} />
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                      STEM_EXPLORER_BADGE
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <XCircle size={64} style={{ color: 'var(--accent-orange)' }} />
                  <div>
                    <h3 style={{ fontSize: '20px', color: '#fff' }}>Keep Learning!</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                      You scored **{score}/{quizQuestions.length}**. Re-read the curriculum topics on the left and try again to score 3/3!
                    </p>
                  </div>
                </>
              )}
              
              <button onClick={restartQuiz} className="btn btn-outline" style={{ marginTop: '10px' }}>
                Try Again
              </button>
            </div>
          ) : (
            // Active Quiz Screen
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flexGrow: 1 }}>
              {/* Progress bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <span>STEM EVALUATION</span>
                  <span>QUESTION {currentQuestionIndex + 1} OF {quizQuestions.length}</span>
                </div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                  <div style={{
                    width: `${((currentQuestionIndex) / quizQuestions.length) * 100}%`,
                    height: '100%',
                    background: 'var(--accent-cyan)',
                    boxShadow: '0 0 5px var(--accent-cyan)',
                    borderRadius: '2px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>

              {/* Question Text */}
              <h4 style={{ fontSize: '15px', color: '#fff', lineHeight: '1.5', fontFamily: 'var(--font-body)' }}>
                {quizQuestions[currentQuestionIndex].text}
              </h4>

              {/* Quiz Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {quizQuestions[currentQuestionIndex].options.map((opt, oIdx) => {
                  const isSel = selectedOption === oIdx;
                  const isCorrect = oIdx === quizQuestions[currentQuestionIndex].correct;
                  
                  let optionClass = '';
                  if (isSel) optionClass = 'selected';
                  if (showExplanation) {
                    if (isCorrect) optionClass = 'correct-ans';
                    else if (isSel) optionClass = 'incorrect-ans';
                  }

                  return (
                    <button
                      key={oIdx}
                      className={`quiz-option-btn ${optionClass}`}
                      onClick={() => handleOptionSelect(oIdx)}
                      disabled={showExplanation}
                    >
                      <span style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        border: '1px solid',
                        borderColor: isSel ? 'var(--accent-cyan)' : 'var(--border-glass)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '10px',
                        fontFamily: 'var(--font-mono)',
                        flexShrink: 0
                      }}>
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Explanation section */}
              {showExplanation && (
                <div style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-glass)',
                  padding: '12px',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.5'
                }}>
                  <strong style={{ color: '#fff' }}>Explanation: </strong>
                  {quizQuestions[currentQuestionIndex].explanation}
                </div>
              )}

              {/* Navigation button */}
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
                {!showExplanation ? (
                  <button
                    onClick={handleCheckAnswer}
                    disabled={selectedOption === null}
                    className="btn btn-cyan"
                    style={{ width: '100%', padding: '10px' }}
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="btn btn-purple"
                    style={{ width: '100%', padding: '10px' }}
                  >
                    {currentQuestionIndex === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                    <ChevronRight size={14} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
