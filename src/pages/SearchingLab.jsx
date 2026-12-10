import { useEffect, useRef } from 'react';
import PageHeader from '../components/PageHeader';
import BinarySearchVisualizer from '../simulations/searching/BinarySearchVisualizer';
import GuidedLearning from '../components/GuidedLearning';
import Quiz from '../components/Quiz';
import { GUIDED_EXPERIMENTS } from '../data/experiments';
import { QUIZ_DATA } from '../data/quizData';
import { useProgress } from '../context/ProgressContext';

export default function SearchingLab() {
  const { setLastVisitedLab } = useProgress();
  const quizRef = useRef(null);

  useEffect(() => {
    setLastVisitedLab('searching');
  }, [setLastVisitedLab]);

  const scrollToQuiz = () => {
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Learning Lab 03 • Intermediate"
        title="Searching Lab — Binary Search"
        subtitle="Binary Search finds a target element in a sorted array by repeatedly dividing the search interval into two halves."
      />

      <BinarySearchVisualizer />

      <div className="lab-learning-grid">
        <GuidedLearning
          experiment={GUIDED_EXPERIMENTS.searching}
          onJumpToQuiz={scrollToQuiz}
        />
        <div ref={quizRef}>
          <Quiz quiz={QUIZ_DATA.searching} />
        </div>
      </div>
    </div>
  );
}
