import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SortingVisualizer from '../simulations/sorting/SortingVisualizer';
import GuidedLearning from '../components/GuidedLearning';
import Quiz from '../components/Quiz';
import { GUIDED_EXPERIMENTS } from '../data/experiments';
import { QUIZ_DATA } from '../data/quizData';
import { useProgress } from '../context/ProgressContext';

export default function SortingLab() {
  const [searchParams] = useSearchParams();
  const initialAlgo = searchParams.get('algo') || 'bubble';
  const { setLastVisitedLab } = useProgress();
  const quizRef = useRef(null);

  useEffect(() => {
    setLastVisitedLab('sorting');
  }, [setLastVisitedLab]);

  const scrollToQuiz = () => {
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Learning Lab 01 • Beginner"
        title="Sorting Lab"
        subtitle="Watch how Bubble Sort and Selection Sort compare values, track minimums, and swap elements step by step."
      />

      <SortingVisualizer initialAlgorithm={initialAlgo} />

      <div className="lab-learning-grid">
        <GuidedLearning
          experiment={GUIDED_EXPERIMENTS.sorting}
          onJumpToQuiz={scrollToQuiz}
        />
        <div ref={quizRef}>
          <Quiz quiz={QUIZ_DATA.sorting} />
        </div>
      </div>
    </div>
  );
}
