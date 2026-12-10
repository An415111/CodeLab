import { Link } from 'react-router-dom';
import {
  Code2,
  FlaskConical,
  Eye,
  Zap,
  GraduationCap,
  BarChart3,
  Layers,
  Search,
  ArrowRight,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

const EDUCATIONAL_PILLARS = [
  {
    icon: FlaskConical,
    title: 'Learning Through Experimentation',
    description:
      'Change array inputs, stack values, and search targets freely to test edge cases and build real intuition.',
  },
  {
    icon: Eye,
    title: 'Visual Understanding',
    description:
      'Color-coded bars, pointer markers, and vertical/horizontal containers make internal memory movement unmistakable.',
  },
  {
    icon: Zap,
    title: 'Instant Feedback',
    description:
      'Every step updates a live plain-English explanation, while predictions and quizzes verify comprehension immediately.',
  },
  {
    icon: GraduationCap,
    title: 'Self-Paced Learning',
    description:
      'Pause, resume, step backward, or slow down playback speed at any moment—no timers or pressure.',
  },
];

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="PromptWars × 7BLOCKS Hackathon • Practical Learning Simulator"
        title="About CodeLab"
        subtitle="Don't Just Memorize. Experiment, Visualize & Understand."
      />

      <section className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div className="brand-mark" aria-hidden="true">
            <Code2 size={20} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Our Mission</h2>
            <span style={{ fontSize: '0.84rem', color: 'var(--accent-secondary)' }}>
              Designed for students, educators, and self-learners
            </span>
          </div>
        </div>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.65 }}>
          CodeLab makes computer science easier to understand by transforming theoretical concepts
          into practical, interactive experiments. Instead of memorizing pseudocode before an exam,
          learners can watch comparisons, swaps, stack frames, queue pointers, and search intervals
          evolve step by step right in the browser.
        </p>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h2 className="section-heading">Three Interactive Learning Laboratories</h2>
        <div className="labs-grid" style={{ marginBottom: 0 }}>
          <article className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div className="lab-card-icon violet">
                <BarChart3 size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.08rem' }}>Sorting Lab</h3>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Explore Bubble Sort (with early-exit optimization) and Selection Sort with custom
              arrays, live comparison/swap counters, and complexity references.
            </p>
            <Link to="/sorting" className="btn btn-secondary btn-sm">
              Open Sorting Lab <ArrowRight size={14} />
            </Link>
          </article>

          <article className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div className="lab-card-icon cyan">
                <Layers size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.08rem' }}>Stack & Queue Lab</h3>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Contrast LIFO Stacks and FIFO Queues through Push, Pop, Peek, Enqueue, Dequeue, and
              Front operations with overflow/underflow validation.
            </p>
            <Link to="/structures" className="btn btn-secondary btn-sm">
              Open Data Structure Lab <ArrowRight size={14} />
            </Link>
          </article>

          <article className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div className="lab-card-icon emerald">
                <Search size={20} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.08rem' }}>Searching Lab</h3>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Visualize Binary Search with Left, Middle, and Right pointers, automatic unsorted
              input protection, and clear half-elimination explanations.
            </p>
            <Link to="/searching" className="btn btn-secondary btn-sm">
              Open Searching Lab <ArrowRight size={14} />
            </Link>
          </article>
        </div>
      </section>

      <section className="card">
        <h2 className="section-heading">Educational Value</h2>
        <div className="how-grid">
          {EDUCATIONAL_PILLARS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="how-step-card">
              <div style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>
                <Icon size={20} />
              </div>
              <h4>{title}</h4>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
