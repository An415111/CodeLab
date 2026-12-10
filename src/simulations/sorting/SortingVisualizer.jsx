import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Shuffle,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { generateBubbleSortSteps } from './BubbleSort';
import { generateSelectionSortSteps } from './SelectionSort';
import { SORTING_COMPLEXITY } from '../../utils/complexity';
import { parseNumericArrayInput, SORTING_LIMITS } from '../../utils/validation';
import { useProgress } from '../../context/ProgressContext';

function createRandomArray(size) {
  return Array.from(
    { length: size },
    () =>
      Math.floor(
        Math.random() * (SORTING_LIMITS.MAX_VALUE - SORTING_LIMITS.MIN_VALUE + 1)
      ) + SORTING_LIMITS.MIN_VALUE
  );
}

const DEFAULT_ARRAY = [42, 18, 65, 29, 11, 54, 23, 37];

export default function SortingVisualizer({ initialAlgorithm = 'bubble' }) {
  const { markSimulationCompleted, settings, effectiveReducedMotion } = useProgress();

  const [algorithm, setAlgorithm] = useState(
    initialAlgorithm === 'selection' ? 'selection' : 'bubble'
  );
  const [baseArray, setBaseArray] = useState(DEFAULT_ARRAY);
  const [arraySize, setArraySize] = useState(DEFAULT_ARRAY.length);
  const [customInput, setCustomInput] = useState(DEFAULT_ARRAY.join(', '));
  const [inputError, setInputError] = useState('');
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (initialAlgorithm === 'bubble' || initialAlgorithm === 'selection') {
      setAlgorithm(initialAlgorithm);
      setIsPlaying(false);
      setStepIndex(0);
    }
  }, [initialAlgorithm]);

  const steps = useMemo(() => {
    return algorithm === 'bubble'
      ? generateBubbleSortSteps(baseArray)
      : generateSelectionSortSteps(baseArray);
  }, [algorithm, baseArray]);

  const maxStepIndex = steps.length - 1;
  const currentStep = steps[Math.min(stepIndex, maxStepIndex)];
  const complexity = SORTING_COMPLEXITY[algorithm];

  const stopPlayback = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  // Single deterministic playback loop
  useEffect(() => {
    if (!isPlaying) return undefined;

    if (stepIndex >= maxStepIndex) {
      setIsPlaying(false);
      markSimulationCompleted(algorithm);
      return undefined;
    }

    const baseDelay = effectiveReducedMotion || !settings.animationsEnabled ? 180 : 620;
    const delay = Math.max(80, Math.round(baseDelay / speedMultiplier));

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
    stepIndex,
    maxStepIndex,
    speedMultiplier,
    algorithm,
    markSimulationCompleted,
    effectiveReducedMotion,
    settings.animationsEnabled,
  ]);

  // Also record completion when user manually steps to the end
  useEffect(() => {
    if (currentStep.phase === 'done') {
      markSimulationCompleted(algorithm);
    }
  }, [currentStep.phase, algorithm, markSimulationCompleted]);

  const handleAlgorithmChange = (nextAlgo) => {
    stopPlayback();
    setAlgorithm(nextAlgo);
    setStepIndex(0);
  };

  const handleGenerateRandom = () => {
    stopPlayback();
    const next = createRandomArray(arraySize);
    setBaseArray(next);
    setCustomInput(next.join(', '));
    setInputError('');
    setStepIndex(0);
  };

  const handleSizeChange = (e) => {
    const newSize = Number(e.target.value);
    setArraySize(newSize);
    stopPlayback();
    const next = createRandomArray(newSize);
    setBaseArray(next);
    setCustomInput(next.join(', '));
    setInputError('');
    setStepIndex(0);
  };

  const handleApplyCustomArray = (e) => {
    e.preventDefault();
    const result = parseNumericArrayInput(customInput, {
      minSize: SORTING_LIMITS.MIN_SIZE,
      maxSize: SORTING_LIMITS.MAX_SIZE,
      minValue: SORTING_LIMITS.MIN_VALUE,
      maxValue: SORTING_LIMITS.MAX_VALUE,
    });

    if (!result.valid) {
      setInputError(result.error);
      return;
    }

    stopPlayback();
    setInputError('');
    setBaseArray(result.values);
    setArraySize(result.values.length);
    setStepIndex(0);
  };

  const handleStartOrResume = () => {
    if (stepIndex >= maxStepIndex) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handlePause = () => {
    stopPlayback();
  };

  const handleReset = () => {
    stopPlayback();
    setStepIndex(0);
  };

  const handleNextStep = () => {
    stopPlayback();
    setStepIndex((prev) => Math.min(prev + 1, maxStepIndex));
  };

  const handlePrevStep = () => {
    stopPlayback();
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const maxBarValue = Math.max(...currentStep.array, 1);

  const getBarClass = (idx) => {
    if (currentStep.swapping.includes(idx)) return 'bar-rect swapping';
    if (currentStep.comparing.includes(idx)) return 'bar-rect comparing';
    if (currentStep.minIndex === idx) return 'bar-rect minimum';
    if (currentStep.sortedIndices.includes(idx)) return 'bar-rect sorted';
    return 'bar-rect';
  };

  const isStarted = stepIndex > 0;
  const isFinished = stepIndex >= maxStepIndex;

  return (
    <div className="lab-workspace">
      <div className="simulator-main">
        {/* Controls Card */}
        <div className="card controls-panel">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div className="tabs" role="tablist" aria-label="Sorting algorithm selector">
              <button
                type="button"
                role="tab"
                aria-selected={algorithm === 'bubble'}
                className={`tab-btn${algorithm === 'bubble' ? ' active' : ''}`}
                onClick={() => handleAlgorithmChange('bubble')}
              >
                Bubble Sort
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={algorithm === 'selection'}
                className={`tab-btn${algorithm === 'selection' ? ' active' : ''}`}
                onClick={() => handleAlgorithmChange('selection')}
              >
                Selection Sort
              </button>
            </div>

            <div className="controls-row">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleGenerateRandom}
              >
                <Shuffle size={15} />
                Generate Random Array
              </button>
            </div>
          </div>

          <form className="custom-array-form" onSubmit={handleApplyCustomArray}>
            <input
              type="text"
              className="input"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Enter numbers e.g. 42, 18, 65, 29, 11"
              aria-label="Custom numeric array input"
            />
            <button type="submit" className="btn btn-secondary">
              Apply Array
            </button>
          </form>

          {inputError && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{inputError}</span>
            </div>
          )}

          <div className="controls-row" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center' }}>
              <label className="control-field">
                <span className="control-field-label">
                  <span>Array Size</span>
                  <span className="mono">{arraySize}</span>
                </span>
                <input
                  type="range"
                  className="range-slider"
                  min={SORTING_LIMITS.MIN_SIZE}
                  max={SORTING_LIMITS.MAX_SIZE}
                  value={arraySize}
                  onChange={handleSizeChange}
                />
              </label>

              <label className="control-field">
                <span className="control-field-label">
                  <span>Animation Speed</span>
                  <span className="mono">{speedMultiplier}x</span>
                </span>
                <input
                  type="range"
                  className="range-slider"
                  min={0.25}
                  max={4}
                  step={0.25}
                  value={speedMultiplier}
                  onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="controls-row">
              {!isPlaying ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleStartOrResume}
                >
                  <Play size={15} />
                  {isStarted && !isFinished ? 'Resume' : 'Start'}
                </button>
              ) : (
                <button type="button" className="btn btn-secondary" onClick={handlePause}>
                  <Pause size={15} />
                  Pause
                </button>
              )}

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePrevStep}
                disabled={stepIndex <= 0}
                title="Previous Step"
              >
                <SkipBack size={15} />
                Prev Step
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleNextStep}
                disabled={stepIndex >= maxStepIndex}
                title="Next Step"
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

        {/* Live Explanation Engine */}
        <div className="live-explanation" role="status" aria-live="polite">
          <Sparkles size={19} color="var(--accent-secondary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div className="live-explanation-label">Live Explanation Engine</div>
            <p className="live-explanation-text">{currentStep.explanation}</p>
          </div>
        </div>

        {/* Visualization Stage */}
        <div className="sorting-stage">
          <div className="bars-container" aria-label="Sorting bars visualization">
            {currentStep.array.map((value, idx) => {
              const heightPercent = Math.max(12, Math.round((value / maxBarValue) * 100));
              return (
                <div key={idx} className="bar-slot">
                  <span className="bar-value">{value}</span>
                  <div
                    className={getBarClass(idx)}
                    style={{ height: `${heightPercent}%` }}
                    title={`Index ${idx}: ${value}`}
                  />
                  <span className="bar-index">{idx}</span>
                </div>
              );
            })}
          </div>

          <div className="legend-row" aria-label="Visualization color legend">
            <span className="legend-item">
              <span className="legend-swatch swatch-unsorted" />
              Unsorted
            </span>
            <span className="legend-item">
              <span className="legend-swatch swatch-comparing" />
              Comparing
            </span>
            <span className="legend-item">
              <span className="legend-swatch swatch-swapping" />
              Swapping
            </span>
            {algorithm === 'selection' && (
              <span className="legend-item">
                <span className="legend-swatch swatch-minimum" />
                Current Minimum
              </span>
            )}
            <span className="legend-item">
              <span className="legend-swatch swatch-sorted" />
              Sorted
            </span>
          </div>
        </div>
      </div>

      {/* Sorting Information Panel */}
      <aside className="card info-panel" aria-label="Sorting information panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{complexity.name}</h3>
          {isFinished ? (
            <span className="badge badge-success">
              <CheckCircle2 size={12} />
              Sorted
            </span>
          ) : (
            <span className="badge badge-violet">Pass {currentStep.pass}</span>
          )}
        </div>

        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {complexity.summary}
        </p>

        <div className="metrics-list">
          <div className="metric-box">
            <div className="metric-box-label">Current Step</div>
            <div className="metric-box-val">
              {stepIndex} / {maxStepIndex}
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Array Length</div>
            <div className="metric-box-val">{currentStep.array.length}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Comparisons</div>
            <div className="metric-box-val">{currentStep.comparisons}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Swaps</div>
            <div className="metric-box-val">{currentStep.swaps}</div>
          </div>
        </div>

        <div className="card-elevated">
          <h4 style={{ margin: '0 0 8px', fontSize: '0.88rem' }}>Complexity Reference</h4>
          <table className="complexity-table">
            <tbody>
              <tr>
                <th>Best Time</th>
                <td>{complexity.best}</td>
              </tr>
              <tr>
                <th>Average Time</th>
                <td>{complexity.average}</td>
              </tr>
              <tr>
                <th>Worst Time</th>
                <td>{complexity.worst}</td>
              </tr>
              <tr>
                <th>Space Complexity</th>
                <td>{complexity.space}</td>
              </tr>
            </tbody>
          </table>
          <p style={{ margin: '8px 0 0', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            {complexity.bestNote}
          </p>
        </div>
      </aside>
    </div>
  );
}
