import { useState } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import ProgressBar from './ProgressBar';

export default function Quiz({ quiz }) {
  const { progress, recordQuizAttempt } = useProgress();
  const savedQuiz = progress.quizStats?.[quiz.labId];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const questions = quiz.questions;
  const currentQ = questions[currentIndex];
  const score = answers.filter((a) => a.isCorrect).length;

  const handleCheckAnswer = () => {
    if (selectedChoice === null || isSubmitted) return;
    const isCorrect = selectedChoice === currentQ.correctIndex;
    setIsSubmitted(true);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQ.id,
        selectedChoice,
        correctIndex: currentQ.correctIndex,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedChoice(null);
      setIsSubmitted(false);
    } else {
      const finalScore = answers.filter((a) => a.isCorrect).length;
      recordQuizAttempt(quiz.labId, finalScore, questions.length);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedChoice(null);
    setIsSubmitted(false);
    setAnswers([]);
    setFinished(false);
  };

  const pct = Math.round((score / questions.length) * 100);

  return (
    <section className="card" aria-labelledby={`quiz-title-${quiz.labId}`}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '12px',
        }}
      >
        <div>
          <span className="badge badge-violet">Knowledge Check Quiz</span>
          <h3 id={`quiz-title-${quiz.labId}`} style={{ margin: '8px 0 4px', fontSize: '1.15rem' }}>
            {quiz.title}
          </h3>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {quiz.description}
          </p>
        </div>

        {savedQuiz && savedQuiz.bestScore !== null && (
          <span className="badge badge-success">
            <Award size={13} />
            Best: {savedQuiz.bestScore}/{questions.length}
          </span>
        )}
      </div>

      {!finished ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '14px' }}>
          <ProgressBar
            value={((currentIndex + (isSubmitted ? 1 : 0)) / questions.length) * 100}
            label={`Question ${currentIndex + 1} of ${questions.length}`}
          />

          <div
            style={{
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p style={{ margin: '0 0 12px', fontWeight: 600, fontSize: '0.98rem' }}>
              {currentQ.question}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {currentQ.options.map((opt, idx) => {
                let optionClass = 'quiz-option';
                if (isSubmitted) {
                  if (idx === currentQ.correctIndex) optionClass += ' correct';
                  else if (idx === selectedChoice) optionClass += ' incorrect';
                } else if (selectedChoice === idx) {
                  optionClass += ' selected';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    className={optionClass}
                    disabled={isSubmitted}
                    onClick={() => setSelectedChoice(idx)}
                  >
                    <span className="quiz-letter">{String.fromCharCode(65 + idx)}</span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {isSubmitted && idx === currentQ.correctIndex && (
                      <CheckCircle2 size={17} color="var(--color-success)" />
                    )}
                    {isSubmitted &&
                      idx === selectedChoice &&
                      idx !== currentQ.correctIndex && (
                        <XCircle size={17} color="var(--color-error)" />
                      )}
                  </button>
                );
              })}
            </div>
          </div>

          {isSubmitted && (
            <div
              className={`alert ${
                selectedChoice === currentQ.correctIndex ? 'alert-success' : 'alert-error'
              }`}
              role="status"
            >
              <div>
                <strong>
                  {selectedChoice === currentQ.correctIndex ? 'Correct!' : 'Incorrect.'}
                </strong>{' '}
                {currentQ.explanation}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Current Score: <strong>{score}</strong> / {questions.length}
            </span>

            {!isSubmitted ? (
              <button
                type="button"
                className="btn btn-primary"
                disabled={selectedChoice === null}
                onClick={handleCheckAnswer}
              >
                Submit Answer
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={handleNext}>
                <span>
                  {currentIndex + 1 < questions.length ? 'Next Question' : 'View Results'}
                </span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          style={{
            marginTop: '14px',
            padding: '20px',
            borderRadius: '14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Quiz Completed
              </div>
              <h4 style={{ margin: '2px 0 0', fontSize: '1.35rem' }}>
                You scored {score} out of {questions.length} ({pct}%)
              </h4>
            </div>
            <span className={`badge ${pct >= 70 ? 'badge-success' : 'badge-warning'}`}>
              {pct >= 80 ? 'Strong Mastery' : pct >= 50 ? 'Good Progress' : 'Keep Practicing'}
            </span>
          </div>

          <ProgressBar value={pct} label="Result Accuracy" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {questions.map((q, idx) => {
              const ans = answers[idx];
              return (
                <div
                  key={q.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    fontSize: '0.84rem',
                    padding: '7px 10px',
                    borderRadius: '8px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Q{idx + 1}. {q.question}
                  </span>
                  {ans?.isCorrect ? (
                    <CheckCircle2 size={16} color="var(--color-success)" style={{ flexShrink: 0 }} />
                  ) : (
                    <XCircle size={16} color="var(--color-error)" style={{ flexShrink: 0 }} />
                  )}
                </div>
              );
            })}
          </div>

          <div>
            <button type="button" className="btn btn-primary" onClick={handleRetry}>
              <RotateCcw size={15} />
              Retry Quiz
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
