import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Circle,
  RotateCcw,
  ArrowRight,
  Cpu,
  FlaskConical,
  TrendingUp,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import Modal from '../components/Modal';
import { LEARNING_LABS } from '../data/labData';
import { useProgress } from '../context/ProgressContext';

const SIMULATION_LABELS = {
  bubble: 'Bubble Sort',
  selection: 'Selection Sort',
  stack: 'Stack (LIFO)',
  queue: 'Queue (FIFO)',
  binary: 'Binary Search',
};

export default function Progress() {
  const { progress, metrics, resetProgress } = useProgress();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmOpen(false);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Learning Analytics"
        title="My Learning Progress"
        subtitle="All progress is tracked locally in your browser from real simulations, guided experiments, and quiz submissions."
        actions={
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setConfirmOpen(true)}
            disabled={!metrics.hasStarted}
          >
            <RotateCcw size={15} />
            Reset Progress
          </button>
        }
      />

      <section className="stats-grid" aria-label="Progress summary">
        <StatCard
          label="Simulations Practiced"
          value={`${metrics.simulationsCompleted} / ${metrics.totalSimulations}`}
          hint="Hands-on algorithm runs"
          icon={Cpu}
        />
        <StatCard
          label="Guided Experiments"
          value={`${metrics.experimentsCompleted} / ${metrics.totalExperiments}`}
          hint="Prediction & concept checks"
          icon={FlaskConical}
        />
        <StatCard
          label="Quizzes Attempted"
          value={`${metrics.quizzesCompleted} / ${metrics.totalQuizzes}`}
          hint={`${metrics.totalQuizAttempts} total submissions`}
          icon={Award}
        />
        <StatCard
          label="Overall Mastery"
          value={`${metrics.overallPercent}%`}
          hint="Combined milestone score"
          icon={TrendingUp}
        />
      </section>

      <section className="card" style={{ marginBottom: '20px' }}>
        <ProgressBar
          value={metrics.overallPercent}
          label="Overall Curriculum Progress"
        />
        {!metrics.hasStarted && (
          <div className="empty-state-box" style={{ marginTop: '16px' }}>
            <strong>No activity recorded yet.</strong>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Run any simulation to completion, complete a guided experiment, or submit a quiz to
              see your real progress update here.
            </p>
            <div>
              <Link to="/sorting" className="btn btn-primary btn-sm">
                Start with Sorting Lab
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </section>

      <section aria-label="Lab-by-lab breakdown" className="progress-labs-grid">
        {LEARNING_LABS.map((lab) => {
          const experimentDone = progress.completedExperiments.includes(lab.id);
          const quiz = progress.quizStats?.[lab.id] || {
            attempts: 0,
            bestScore: null,
            totalQuestions: 6,
          };

          const simDoneCount = lab.simulations.filter((s) =>
            progress.completedSimulations.includes(s)
          ).length;

          const labMilestones = lab.simulations.length + 2; // sims + experiment + quiz
          const labAchieved =
            simDoneCount + (experimentDone ? 1 : 0) + (quiz.attempts > 0 ? 1 : 0);
          const labPercent = Math.round((labAchieved / labMilestones) * 100);

          return (
            <article key={lab.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{lab.title}</h3>
                <span className="badge badge-neutral">{labPercent}%</span>
              </div>

              <ProgressBar value={labPercent} showPercent={false} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.86rem' }}>
                <div style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Simulations</div>
                {lab.simulations.map((simId) => {
                  const done = progress.completedSimulations.includes(simId);
                  return (
                    <div
                      key={simId}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      {done ? (
                        <CheckCircle2 size={16} color="var(--color-success)" />
                      ) : (
                        <Circle size={16} color="var(--text-muted)" />
                      )}
                      <span>{SIMULATION_LABELS[simId]}</span>
                    </div>
                  );
                })}

                <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Guided Experiment
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {experimentDone ? (
                    <CheckCircle2 size={16} color="var(--color-success)" />
                  ) : (
                    <Circle size={16} color="var(--text-muted)" />
                  )}
                  <span>{experimentDone ? 'Completed' : 'Not completed yet'}</span>
                </div>

                <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Quiz Performance
                </div>
                <div className="card-elevated" style={{ padding: '10px 12px' }}>
                  <div>
                    Attempts: <strong>{quiz.attempts}</strong>
                  </div>
                  <div>
                    Best Score:{' '}
                    <strong>
                      {quiz.bestScore !== null
                        ? `${quiz.bestScore} / ${quiz.totalQuestions}`
                        : 'Not attempted'}
                    </strong>
                  </div>
                </div>
              </div>

              <Link to={lab.path} className="btn btn-secondary btn-sm" style={{ marginTop: 'auto' }}>
                Open {lab.title}
                <ArrowRight size={14} />
              </Link>
            </article>
          );
        })}
      </section>

      <Modal
        isOpen={confirmOpen}
        title="Reset All Learning Progress?"
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </button>
            <button type="button" className="btn btn-danger" onClick={handleConfirmReset}>
              Yes, Reset Progress
            </button>
          </>
        }
      >
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          This will clear your completed simulations, guided experiment status, and saved quiz
          scores from LocalStorage. This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
