import { useState } from 'react';
import {
  Target,
  BookOpen,
  Flag,
  ListChecks,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  Square,
  CheckSquare,
  Sparkles,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

export default function GuidedLearning({ experiment, onJumpToQuiz }) {
  const { progress, markExperimentCompleted } = useProgress();
  const isCompleted = progress.completedExperiments.includes(experiment.labId);

  const [checkedSteps, setCheckedSteps] = useState([]);
  const [selectedPrediction, setSelectedPrediction] = useState(null);
  const [predictionSubmitted, setPredictionSubmitted] = useState(false);

  const toggleStep = (idx) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleSubmitPrediction = () => {
    if (selectedPrediction === null) return;
    setPredictionSubmitted(true);
    markExperimentCompleted(experiment.labId);
  };

  const isPredictionCorrect =
    predictionSubmitted &&
    selectedPrediction === experiment.predictionQuestion.correctIndex;

  return (
    <section className="card guided-card" aria-labelledby="guided-learning-title">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <div>
          <span className="badge badge-cyan">Guided Learning System</span>
          <h3 id="guided-learning-title" style={{ margin: '8px 0 0', fontSize: '1.15rem' }}>
            {experiment.title}
          </h3>
        </div>

        {isCompleted ? (
          <span className="badge badge-success">
            <CheckCircle2 size={13} />
            Experiment Completed
          </span>
        ) : (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => markExperimentCompleted(experiment.labId)}
          >
            <CheckCircle2 size={14} />
            Mark Complete
          </button>
        )}
      </div>

      {/* 1. Learning Objective */}
      <div className="guided-block">
        <h4>
          <Target size={15} />
          1. Learning Objective
        </h4>
        <p>{experiment.learningObjective}</p>
      </div>

      {/* 2. What You Will Learn */}
      <div className="guided-block">
        <h4>
          <BookOpen size={15} />
          2. What You Will Learn
        </h4>
        <ul className="guided-list">
          {experiment.whatYouWillLearn.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      {/* 3. Experiment Goal */}
      <div className="guided-block">
        <h4>
          <Flag size={15} />
          3. Experiment Goal
        </h4>
        <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
          {experiment.experimentGoal}
        </p>
      </div>

      {/* 4. Step-by-Step Instructions */}
      <div className="guided-block">
        <h4>
          <ListChecks size={15} />
          4. Step-by-Step Instructions
        </h4>
        <div className="step-checklist">
          {experiment.steps.map((step, idx) => {
            const checked = checkedSteps.includes(idx);
            return (
              <button
                key={step}
                type="button"
                className={`step-check-item${checked ? ' checked' : ''}`}
                onClick={() => toggleStep(idx)}
                aria-pressed={checked}
              >
                {checked ? (
                  <CheckSquare size={17} color="var(--color-success)" style={{ flexShrink: 0 }} />
                ) : (
                  <Square size={17} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                )}
                <span>
                  <strong>Step {idx + 1}:</strong> {step}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Try It Yourself */}
      <div className="guided-block">
        <h4>
          <FlaskConical size={15} />
          5. Try It Yourself
        </h4>
        <p>{experiment.tryItYourself}</p>
      </div>

      {/* 6. Predict the Outcome */}
      <div className="guided-block">
        <h4>
          <HelpCircle size={15} />
          6. Predict the Outcome
        </h4>
        <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
          {experiment.predictionQuestion.prompt}
        </p>

        <div className="prediction-options">
          {experiment.predictionQuestion.options.map((opt, idx) => {
            let stateClass = '';
            if (predictionSubmitted) {
              if (idx === experiment.predictionQuestion.correctIndex) {
                stateClass = ' correct';
              } else if (idx === selectedPrediction) {
                stateClass = ' incorrect';
              }
            } else if (selectedPrediction === idx) {
              stateClass = ' selected';
            }

            return (
              <button
                key={opt}
                type="button"
                className={`quiz-option${stateClass}`}
                disabled={predictionSubmitted}
                onClick={() => setSelectedPrediction(idx)}
              >
                <span className="quiz-letter">{String.fromCharCode(65 + idx)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
          {!predictionSubmitted ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={selectedPrediction === null}
              onClick={handleSubmitPrediction}
            >
              Submit Prediction
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setPredictionSubmitted(false);
                setSelectedPrediction(null);
              }}
            >
              Try Prediction Again
            </button>
          )}
        </div>

        {predictionSubmitted && (
          <div
            className={`alert ${isPredictionCorrect ? 'alert-success' : 'alert-warning'}`}
            style={{ marginTop: '12px' }}
          >
            <div>
              <strong>{isPredictionCorrect ? 'Great intuition!' : 'Let’s review:'}</strong>{' '}
              {isPredictionCorrect
                ? experiment.predictionQuestion.feedbackCorrect
                : experiment.predictionQuestion.feedbackIncorrect}
            </div>
          </div>
        )}
      </div>

      {/* 7. Knowledge Check */}
      <div className="guided-block">
        <h4>
          <Sparkles size={15} />
          7. Knowledge Check
        </h4>
        <p>
          Ready to verify what you discovered? Complete the Knowledge Check Quiz beside this panel to earn your mastery score.
        </p>
        {onJumpToQuiz && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: '10px' }}
            onClick={onJumpToQuiz}
          >
            Go to Knowledge Check Quiz
          </button>
        )}
      </div>

      {/* 8. Final Explanation */}
      <div className="guided-block">
        <h4>
          <Lightbulb size={15} />
          8. Final Explanation (Why It Works)
        </h4>
        <p>{experiment.finalExplanation}</p>
      </div>
    </section>
  );
}
