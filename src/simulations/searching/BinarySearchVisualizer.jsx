import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Shuffle,
  Sparkles,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  ArrowUpDown,
} from 'lucide-react';
import { generateBinarySearchSteps } from './BinarySearch';
import { SEARCH_COMPLEXITY } from '../../utils/complexity';
import {
  parseNumericArrayInput,
  isArraySortedAscending,
  validateTargetInput,
  SEARCH_LIMITS,
} from '../../utils/validation';
import { useProgress } from '../../context/ProgressContext';

function createSortedArray(size = 11) {
  const set = new Set();
  while (set.size < size) {
    set.add(Math.floor(Math.random() * 88) + 4);
  }
  return Array.from(set).sort((a, b) => a - b);
}

const DEFAULT_SORTED = [4, 9, 14, 18, 25, 31, 39, 46, 54, 68, 77];

export default function BinarySearchVisualizer() {
  const { markSimulationCompleted, settings, effectiveReducedMotion } = useProgress();

  const [arrayValues, setArrayValues] = useState(DEFAULT_SORTED);
  const [arrayInput, setArrayInput] = useState(DEFAULT_SORTED.join(', '));
  const [targetInput, setTargetInput] = useState('25');
  const [activeTarget, setActiveTarget] = useState(25);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const [arrayError, setArrayError] = useState('');
  const [targetError, setTargetError] = useState('');
  const [unsortedWarning, setUnsortedWarning] = useState(false);

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const isSorted = useMemo(() => isArraySortedAscending(arrayValues), [arrayValues]);

  const steps = useMemo(() => {
    if (!isSorted) {
      return [
        {
          array: arrayValues,
          target: activeTarget,
          left: 0,
          right: arrayValues.length - 1,
          mid: null,
          eliminated: [],
          foundIndex: null,
          comparisons: 0,
          status: 'invalid-unsorted',
          explanation:
            'Binary Search cannot run yet because this array is not sorted in ascending order. Click "Sort Array Automatically" to prepare it.',
        },
      ];
    }
    return generateBinarySearchSteps(arrayValues, activeTarget);
  }, [arrayValues, activeTarget, isSorted]);

  const maxStepIndex = steps.length - 1;
  const currentStep = steps[Math.min(stepIndex, maxStepIndex)];

  const stopPlayback = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (!isPlaying || !isSorted) return undefined;

    if (stepIndex >= maxStepIndex) {
      setIsPlaying(false);
      markSimulationCompleted('binary');
      return undefined;
    }

    const baseDelay = effectiveReducedMotion || !settings.animationsEnabled ? 220 : 850;
    const delay = Math.max(120, Math.round(baseDelay / speedMultiplier));

    timerRef.current = setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, maxStepIndex));
    }, delay);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [
    isPlaying,
    isSorted,
    stepIndex,
    maxStepIndex,
    speedMultiplier,
    markSimulationCompleted,
    effectiveReducedMotion,
    settings.animationsEnabled,
  ]);

  useEffect(() => {
    if (currentStep.status === 'found' || currentStep.status === 'not-found') {
      markSimulationCompleted('binary');
    }
  }, [currentStep.status, markSimulationCompleted]);

  const handleGenerateSorted = () => {
    stopPlayback();
    const next = createSortedArray(11);
    const randomTarget = next[Math.floor(Math.random() * next.length)];
    setArrayValues(next);
    setArrayInput(next.join(', '));
    setTargetInput(String(randomTarget));
    setActiveTarget(randomTarget);
    setArrayError('');
    setTargetError('');
    setUnsortedWarning(false);
    setStepIndex(0);
  };

  const handleApplyInputs = (e) => {
    e.preventDefault();
    stopPlayback();

    const parsedArray = parseNumericArrayInput(arrayInput, {
      minSize: SEARCH_LIMITS.MIN_SIZE,
      maxSize: SEARCH_LIMITS.MAX_SIZE,
      minValue: SEARCH_LIMITS.MIN_VALUE,
      maxValue: SEARCH_LIMITS.MAX_VALUE,
    });

    if (!parsedArray.valid) {
      setArrayError(parsedArray.error);
      return;
    }

    const parsedTarget = validateTargetInput(targetInput);
    if (!parsedTarget.valid) {
      setTargetError(parsedTarget.error);
      return;
    }

    setArrayError('');
    setTargetError('');
    setArrayValues(parsedArray.values);
    setActiveTarget(parsedTarget.value);
    setUnsortedWarning(!isArraySortedAscending(parsedArray.values));
    setStepIndex(0);
  };

  const handleAutoSort = () => {
    stopPlayback();
    const sorted = [...arrayValues].sort((a, b) => a - b);
    setArrayValues(sorted);
    setArrayInput(sorted.join(', '));
    setUnsortedWarning(false);
    setStepIndex(0);
  };

  const handleStartOrResume = () => {
    const parsedTarget = validateTargetInput(targetInput);
    if (!parsedTarget.valid) {
      setTargetError(parsedTarget.error);
      return;
    }
    setTargetError('');

    if (!isSorted) {
      setUnsortedWarning(true);
      return;
    }

    if (parsedTarget.value !== activeTarget) {
      setActiveTarget(parsedTarget.value);
      setStepIndex(0);
    } else if (stepIndex >= maxStepIndex) {
      setStepIndex(0);
    }

    setIsPlaying(true);
  };

  const handleNextStep = () => {
    if (!isSorted) {
      setUnsortedWarning(true);
      return;
    }
    stopPlayback();
    setStepIndex((prev) => Math.min(prev + 1, maxStepIndex));
  };

  const handlePrevStep = () => {
    stopPlayback();
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    stopPlayback();
    setStepIndex(0);
  };

  const getBoxClass = (idx) => {
    if (currentStep.foundIndex === idx) return 'search-box is-found';
    if (currentStep.mid === idx) return 'search-box is-mid';
    if (currentStep.eliminated.includes(idx)) return 'search-box is-eliminated';
    if (idx >= currentStep.left && idx <= currentStep.right) return 'search-box in-range';
    return 'search-box';
  };

  const isStarted = stepIndex > 0;
  const isFinished =
    currentStep.status === 'found' || currentStep.status === 'not-found';

  return (
    <div className="lab-workspace">
      <div className="simulator-main">
        {/* Controls */}
        <div className="card controls-panel">
          <form onSubmit={handleApplyInputs} className="controls-panel">
            <div className="controls-row" style={{ alignItems: 'flex-end' }}>
              <label className="control-field" style={{ flex: '1 1 280px' }}>
                <span className="control-field-label">Sorted Array Values</span>
                <input
                  type="text"
                  className="input mono"
                  value={arrayInput}
                  onChange={(e) => setArrayInput(e.target.value)}
                  placeholder="e.g. 4, 9, 14, 18, 25, 31, 39"
                />
              </label>

              <label className="control-field" style={{ width: '140px', minWidth: '120px' }}>
                <span className="control-field-label">Target Value</span>
                <input
                  type="text"
                  className="input mono"
                  value={targetInput}
                  onChange={(e) => setTargetInput(e.target.value)}
                  placeholder="e.g. 25"
                />
              </label>

              <button type="submit" className="btn btn-secondary">
                Apply Input
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleGenerateSorted}
              >
                <Shuffle size={15} />
                Generate Sorted Array
              </button>
            </div>
          </form>

          {arrayError && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{arrayError}</span>
            </div>
          )}

          {targetError && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{targetError}</span>
            </div>
          )}

          {(unsortedWarning || !isSorted) && (
            <div
              className="alert alert-warning"
              role="alert"
              style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
            >
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', flex: 1 }}>
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Unsorted Array Detected:</strong> Binary Search requires data to be
                  sorted in ascending order so half of the range can be safely eliminated at each
                  step.
                </div>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleAutoSort}>
                <ArrowUpDown size={14} />
                Sort Array Automatically
              </button>
            </div>
          )}

          <div className="controls-row" style={{ justifyContent: 'space-between' }}>
            <label className="control-field">
              <span className="control-field-label">
                <span>Animation Speed</span>
                <span className="mono">{speedMultiplier}x</span>
              </span>
              <input
                type="range"
                className="range-slider"
                min={0.5}
                max={3}
                step={0.5}
                value={speedMultiplier}
                onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
              />
            </label>

            <div className="controls-row">
              {!isPlaying ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleStartOrResume}
                  disabled={!isSorted}
                >
                  <Play size={15} />
                  {isStarted && !isFinished ? 'Resume' : 'Start Search'}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={stopPlayback}
                >
                  <Pause size={15} />
                  Pause
                </button>
              )}

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePrevStep}
                disabled={stepIndex <= 0 || !isSorted}
              >
                <SkipBack size={15} />
                Prev Step
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleNextStep}
                disabled={stepIndex >= maxStepIndex || !isSorted}
              >
                Next Step
                <SkipForward size={15} />
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleReset}
                disabled={stepIndex === 0 && !isPlaying}
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Live Explanation */}
        <div className="live-explanation" role="status" aria-live="polite">
          <Sparkles size={19} color="var(--accent-secondary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div className="live-explanation-label">Live Explanation Engine</div>
            <p className="live-explanation-text">{currentStep.explanation}</p>
          </div>
        </div>

        {/* Search Visualization */}
        <div className="search-stage">
          <div className="search-boxes-grid" aria-label="Binary search array visualization">
            {currentStep.array.map((val, idx) => (
              <div key={`${idx}-${val}`} className="search-cell">
                <div className="pointer-badges">
                  {isSorted && currentStep.left === idx && currentStep.status !== 'not-found' && (
                    <span className="ptr-pill ptr-left" title="Left boundary">
                      L
                    </span>
                  )}
                  {isSorted && currentStep.mid === idx && (
                    <span className="ptr-pill ptr-mid" title="Middle element">
                      M
                    </span>
                  )}
                  {isSorted && currentStep.right === idx && currentStep.status !== 'not-found' && (
                    <span className="ptr-pill ptr-right" title="Right boundary">
                      R
                    </span>
                  )}
                </div>
                <div className={getBoxClass(idx)}>{val}</div>
                <span className="search-index">[{idx}]</span>
              </div>
            ))}
          </div>

          <div className="legend-row">
            <span className="legend-item">
              <span className="ptr-pill ptr-left">L</span> Left Pointer
            </span>
            <span className="legend-item">
              <span className="ptr-pill ptr-mid">M</span> Middle Check
            </span>
            <span className="legend-item">
              <span className="ptr-pill ptr-right">R</span> Right Pointer
            </span>
            <span className="legend-item">
              <span className="legend-swatch swatch-sorted" />
              Target Found
            </span>
            <span className="legend-item" style={{ opacity: 0.55 }}>
              Dimmed = Eliminated Half
            </span>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <aside className="card info-panel" aria-label="Binary Search information panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Binary Search</h3>
          {currentStep.status === 'found' ? (
            <span className="badge badge-success">
              <CheckCircle2 size={12} />
              Found
            </span>
          ) : currentStep.status === 'not-found' ? (
            <span className="badge badge-error">Not Found</span>
          ) : (
            <span className="badge badge-cyan">Target: {activeTarget}</span>
          )}
        </div>

        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {SEARCH_COMPLEXITY.binary.summary}
        </p>

        <div className="metrics-list">
          <div className="metric-box">
            <div className="metric-box-label">Left Index</div>
            <div className="metric-box-val">{isSorted ? currentStep.left : '—'}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Right Index</div>
            <div className="metric-box-val">{isSorted ? currentStep.right : '—'}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Middle Index</div>
            <div className="metric-box-val">
              {currentStep.mid !== null ? currentStep.mid : '—'}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Comparisons</div>
            <div className="metric-box-val">{currentStep.comparisons}</div>
          </div>
        </div>

        <div className="card-elevated">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Current Search Range & Result
          </div>
          <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            {!isSorted
              ? 'Waiting for sorted array'
              : currentStep.left <= currentStep.right
              ? `Indices [${currentStep.left} .. ${currentStep.right}]`
              : 'Empty range (left > right)'}
          </div>
          <div style={{ fontSize: '0.84rem', marginTop: '6px', color: 'var(--text-secondary)' }}>
            Final Result:{' '}
            <strong style={{ color: 'var(--text-primary)' }}>
              {currentStep.status === 'found'
                ? `Found at index ${currentStep.foundIndex}`
                : currentStep.status === 'not-found'
                ? 'Target not in array'
                : 'In progress'}
            </strong>
          </div>
        </div>

        <div className="card-elevated">
          <h4 style={{ margin: '0 0 8px', fontSize: '0.88rem' }}>Complexity Reference</h4>
          <table className="complexity-table">
            <tbody>
              <tr>
                <th>Time (Worst / Avg)</th>
                <td>{SEARCH_COMPLEXITY.binary.worst}</td>
              </tr>
              <tr>
                <th>Time (Best)</th>
                <td>{SEARCH_COMPLEXITY.binary.best}</td>
              </tr>
              <tr>
                <th>Space (Iterative)</th>
                <td>{SEARCH_COMPLEXITY.binary.space}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </aside>
    </div>
  );
}
