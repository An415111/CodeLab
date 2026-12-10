import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layers, ArrowRightLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StackSimulator from '../simulations/structures/StackSimulator';
import QueueSimulator from '../simulations/structures/QueueSimulator';
import GuidedLearning from '../components/GuidedLearning';
import Quiz from '../components/Quiz';
import { GUIDED_EXPERIMENTS } from '../data/experiments';
import { QUIZ_DATA } from '../data/quizData';
import { useProgress } from '../context/ProgressContext';

export default function DataStructureLab() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(tabParam === 'queue' ? 'queue' : 'stack');
  const { setLastVisitedLab } = useProgress();
  const quizRef = useRef(null);

  useEffect(() => {
    setLastVisitedLab('structures');
  }, [setLastVisitedLab]);

  useEffect(() => {
    if (tabParam === 'stack' || tabParam === 'queue') {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const scrollToQuiz = () => {
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Learning Lab 02 • Beginner"
        title="Stack & Queue Data Structure Lab"
        subtitle="Experiment with LIFO Stacks and FIFO Queues interactively to see how insertion and removal rules differ."
        actions={
          <div className="tabs" role="tablist" aria-label="Data structure simulator tabs">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'stack'}
              className={`tab-btn${activeTab === 'stack' ? ' active' : ''}`}
              onClick={() => handleTabChange('stack')}
            >
              <Layers size={15} />
              Stack
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'queue'}
              className={`tab-btn${activeTab === 'queue' ? ' active' : ''}`}
              onClick={() => handleTabChange('queue')}
            >
              <ArrowRightLeft size={15} />
              Queue
            </button>
          </div>
        }
      />

      {activeTab === 'stack' ? <StackSimulator /> : <QueueSimulator />}

      {/* Data Structure Comparison Panel */}
      <section className="card" style={{ marginTop: '20px' }} aria-labelledby="ds-compare-heading">
        <h3 id="ds-compare-heading" style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>
          Stack vs. Queue Comparison
        </h3>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Both Stack and Queue store elements in linear order, but they differ in which end is
          used to remove data. Think of a Stack like a pile of books, and a Queue like people
          waiting in a checkout line.
        </p>

        <div className="comparison-grid">
          <div className="comparison-card">
            <h4>
              <span>Stack</span>
              <span className="badge badge-violet">LIFO</span>
            </h4>
            <ul>
              <li>
                <strong>Order Principle:</strong> Last In, First Out (LIFO)
              </li>
              <li>
                <strong>Insertion (Push):</strong> At the <strong>Top</strong>
              </li>
              <li>
                <strong>Removal (Pop):</strong> From the <strong>Top</strong>
              </li>
              <li>
                <strong>Real-world example:</strong> Undo history, browser back stack, function call stack
              </li>
            </ul>
          </div>

          <div className="comparison-card">
            <h4>
              <span>Queue</span>
              <span className="badge badge-cyan">FIFO</span>
            </h4>
            <ul>
              <li>
                <strong>Order Principle:</strong> First In, First Out (FIFO)
              </li>
              <li>
                <strong>Insertion (Enqueue):</strong> At the <strong>Rear</strong>
              </li>
              <li>
                <strong>Removal (Dequeue):</strong> From the <strong>Front</strong>
              </li>
              <li>
                <strong>Real-world example:</strong> Print job queue, customer support line, task scheduler
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="lab-learning-grid">
        <GuidedLearning
          experiment={GUIDED_EXPERIMENTS.structures}
          onJumpToQuiz={scrollToQuiz}
        />
        <div ref={quizRef}>
          <Quiz quiz={QUIZ_DATA.structures} />
        </div>
      </div>
    </div>
  );
}
