import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  FlaskConical,
  Award,
  TrendingUp,
  ArrowRight,
  Compass,
  Lightbulb,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import LabCard from '../components/LabCard';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import {
  LEARNING_LABS,
  HOW_IT_WORKS_STEPS,
  LEARNING_TIPS,
} from '../data/labData';
import { useProgress } from '../context/ProgressContext';

export default function Dashboard() {
  const { progress, metrics } = useProgress();

  // Deterministic tip of the day based on date, with option to cycle
  const initialTipIndex = new Date().getDate() % LEARNING_TIPS.length;
  const [tipIndex, setTipIndex] = useState(initialTipIndex);
  const currentTip = LEARNING_TIPS[tipIndex];

  const isLabPracticed = (lab) =>
    lab.simulations.some((sim) => progress.completedSimulations.includes(sim)) ||
    progress.completedExperiments.includes(lab.id) ||
    (progress.quizStats?.[lab.id]?.attempts || 0) > 0;

  const recommendedLab =
    LEARNING_LABS.find((lab) => lab.id === progress.lastVisitedLab) ||
    LEARNING_LABS.find((lab) => !isLabPracticed(lab)) ||
    LEARNING_LABS[0];

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner" aria-labelledby="dashboard-hero-title">
        <div className="hero-content">
          <div className="hero-tagline">
            <Sparkles size={14} />
            <span>CodeLab — Don't Just Memorize. Experiment, Visualize & Understand.</span>
          </div>
          <h1 id="dashboard-hero-title" className="hero-title">
            Learn Computer Science by Doing.
          </h1>
          <p className="hero-subtitle">
            Experiment with algorithms, visualize data structures, and understand the logic behind
            every operation.
          </p>
          <div className="hero-actions">
            <Link to="/sorting" className="btn btn-primary">
              <span>Start Sorting Lab</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/structures" className="btn btn-secondary">
              Explore Stack & Queue
            </Link>
            <Link to="/searching" className="btn btn-secondary">
              Try Binary Search
            </Link>
          </div>
        </div>
      </section>

      {/* Dynamic Dashboard Statistics */}
      <section aria-label="Learning statistics" className="stats-grid">
        <StatCard
          label="Available Simulations"
          value={metrics.totalSimulations}
          hint="Bubble, Selection, Stack, Queue, Binary Search"
          icon={Cpu}
        />
        <StatCard
          label="Experiments Completed"
          value={`${metrics.experimentsCompleted} / ${metrics.totalExperiments}`}
          hint="Guided hands-on experiments"
          icon={FlaskConical}
        />
        <StatCard
          label="Quizzes Completed"
          value={`${metrics.quizzesCompleted} / ${metrics.totalQuizzes}`}
          hint={
            metrics.totalQuizAttempts > 0
              ? `${metrics.totalQuizAttempts} total quiz attempt${
                  metrics.totalQuizAttempts === 1 ? '' : 's'
                }`
              : 'No quiz attempts yet'
          }
          icon={Award}
        />
        <StatCard
          label="Learning Progress"
          value={`${metrics.overallPercent}%`}
          hint="Calculated from simulations, labs & quizzes"
          icon={TrendingUp}
        />
      </section>

      {/* Continue Learning + Tip of the Day */}
      <div className="dashboard-split">
        <section className="card" aria-labelledby="continue-learning-heading">
          <h2 id="continue-learning-heading" className="section-heading">
            <Compass size={19} color="var(--accent-primary)" />
            Continue Learning
          </h2>

          {!metrics.hasStarted ? (
            <div className="empty-state-box">
              <strong style={{ fontSize: '0.98rem' }}>
                You haven’t started a lab session yet.
              </strong>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Begin with the Sorting Lab to watch Bubble Sort compare and swap elements step by
                step, then test your intuition with the guided prediction challenge.
              </p>
              <div style={{ marginTop: '4px' }}>
                <Link to="/sorting" className="btn btn-primary btn-sm">
                  Launch First Experiment
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <ProgressBar
                value={metrics.overallPercent}
                label={`Overall Mastery (${metrics.simulationsCompleted} of ${metrics.totalSimulations} simulations practiced)`}
              />

              <div className="card-elevated" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--accent-secondary)', fontWeight: 600 }}>
                    RECOMMENDED NEXT STEP
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: '2px' }}>
                    {recommendedLab.title}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {recommendedLab.description}
                  </div>
                </div>
                <Link to={recommendedLab.path} className="btn btn-primary btn-sm">
                  Continue
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}
        </section>

        <section className="card" aria-labelledby="tip-heading">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
            }}
          >
            <h2 id="tip-heading" className="section-heading" style={{ margin: 0 }}>
              <Lightbulb size={19} color="var(--color-warning)" />
              Learning Tip of the Day
            </h2>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTipIndex((i) => (i + 1) % LEARNING_TIPS.length)}
              title="Next learning tip"
              aria-label="Show next learning tip"
            >
              <RefreshCw size={14} />
            </button>
          </div>

          <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '0.95rem' }}>{currentTip.title}</strong>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              {currentTip.tip}
            </p>
            <div style={{ marginTop: '4px' }}>
              <Link
                to={`/${currentTip.labId}`}
                className="btn btn-secondary btn-sm"
              >
                Try in Lab
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Explore Learning Labs */}
      <section aria-labelledby="explore-labs-heading" style={{ marginBottom: '28px' }}>
        <h2 id="explore-labs-heading" className="section-heading">
          Explore Learning Labs
        </h2>
        <div className="labs-grid">
          {LEARNING_LABS.map((lab) => (
            <LabCard key={lab.id} lab={lab} isCompleted={isLabPracticed(lab)} />
          ))}
        </div>
      </section>

      {/* How CodeLab Works */}
      <section className="card" aria-labelledby="how-it-works-heading">
        <h2 id="how-it-works-heading" className="section-heading">
          How CodeLab Works
        </h2>
        <div className="how-grid">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} className="how-step-card">
              <div className="how-step-num">STEP {item.step}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
