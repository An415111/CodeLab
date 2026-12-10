import { useState } from 'react';
import {
  LogIn,
  LogOut,
  Eye,
  Trash2,
  RotateCcw,
  Sparkles,
  AlertCircle,
  Dices,
} from 'lucide-react';
import { STRUCTURE_LIMITS, validateStructureValue } from '../../utils/validation';
import { useProgress } from '../../context/ProgressContext';

const INITIAL_QUEUE = ['10', '20', '30'];

export default function QueueSimulator() {
  const { markSimulationCompleted } = useProgress();

  const [items, setItems] = useState(INITIAL_QUEUE);
  const [capacity, setCapacity] = useState(8);
  const [inputValue, setInputValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [peekFront, setPeekFront] = useState(false);
  const [explanation, setExplanation] = useState(
    'Queue initialized with 3 starter elements (10, 20, 30). 10 is at the FRONT and 30 is at the REAR.'
  );
  const [history, setHistory] = useState([
    { id: 1, op: 'INIT', detail: 'Starter queue [10, 20, 30]' },
  ]);

  const appendHistory = (op, detail) => {
    setHistory((prev) => [{ id: Date.now() + Math.random(), op, detail }, ...prev].slice(0, 20));
  };

  const handleEnqueue = (e) => {
    e?.preventDefault();
    setPeekFront(false);

    const check = validateStructureValue(inputValue);
    if (!check.valid) {
      setErrorMsg(check.error);
      return;
    }

    if (items.length >= capacity) {
      setErrorMsg(
        `Queue Overflow! Maximum capacity of ${capacity} elements has been reached. Dequeue an item or increase capacity.`
      );
      setExplanation(
        `Enqueue blocked: Queue reached capacity (${capacity}).`
      );
      return;
    }

    setErrorMsg('');
    setItems((prev) => [...prev, check.value]);
    setInputValue('');
    setExplanation(
      `Element ${check.value} was added at the rear of the queue. Rear pointer now points to ${check.value}.`
    );
    appendHistory('ENQUEUE', `Added "${check.value}" at rear`);
    markSimulationCompleted('queue');
  };

  const handleDequeue = () => {
    setPeekFront(false);

    if (items.length === 0) {
      setErrorMsg('Queue Underflow! Cannot dequeue because the queue is empty.');
      setExplanation(
        'Dequeue failed: The queue is empty, so there is no front element to remove.'
      );
      return;
    }

    const removed = items[0];
    setErrorMsg('');
    setItems((prev) => prev.slice(1));
    setExplanation(
      `Dequeued element ${removed} from the front of the queue (FIFO: First In, First Out).`
    );
    appendHistory('DEQUEUE', `Removed "${removed}" from front`);
    markSimulationCompleted('queue');
  };

  const handleFront = () => {
    if (items.length === 0) {
      setErrorMsg('Empty Queue! There is no front element to inspect.');
      setExplanation('Front check failed because the queue has 0 elements.');
      return;
    }

    const frontVal = items[0];
    setErrorMsg('');
    setPeekFront(true);
    setExplanation(
      `Front element is ${frontVal}. Inspecting Front shows who is next in line without removing them.`
    );
    appendHistory('FRONT', `Front element is "${frontVal}"`);
    markSimulationCompleted('queue');
  };

  const handleClear = () => {
    setPeekFront(false);
    setErrorMsg('');
    setItems([]);
    setExplanation('Cleared all elements from the queue. The queue is now empty (size 0).');
    appendHistory('CLEAR', 'Emptied the queue');
  };

  const handleReset = () => {
    setPeekFront(false);
    setErrorMsg('');
    setItems(INITIAL_QUEUE);
    setCapacity(8);
    setInputValue('');
    setExplanation(
      'Queue reset to starter state [10, 20, 30] with capacity 8.'
    );
    setHistory([{ id: Date.now(), op: 'RESET', detail: 'Restored starter queue' }]);
  };

  const handleCapacityChange = (nextCap) => {
    if (nextCap < items.length) {
      setErrorMsg(
        `Cannot lower capacity to ${nextCap} while the queue holds ${items.length} elements.`
      );
      return;
    }
    setErrorMsg('');
    setCapacity(nextCap);
  };

  const handleFillRandom = () => {
    const randomNum = String(Math.floor(Math.random() * 90) + 10);
    setInputValue(randomNum);
    setErrorMsg('');
  };

  const frontElement = items.length > 0 ? items[0] : 'Empty';
  const rearElement = items.length > 0 ? items[items.length - 1] : 'Empty';

  return (
    <div className="ds-grid">
      <div className="simulator-main">
        <div className="card controls-panel">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: '1.08rem' }}>Queue Simulator (FIFO)</h3>
              <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                A Queue is a linear data structure that follows FIFO (First In, First Out).
              </p>
            </div>

            <label className="control-field" style={{ minWidth: '165px' }}>
              <span className="control-field-label">
                <span>Max Capacity</span>
                <span className="mono">{capacity}</span>
              </span>
              <input
                type="range"
                className="range-slider"
                min={STRUCTURE_LIMITS.MIN_CAPACITY}
                max={STRUCTURE_LIMITS.MAX_CAPACITY}
                value={capacity}
                onChange={(e) => handleCapacityChange(Number(e.target.value))}
              />
            </label>
          </div>

          <form onSubmit={handleEnqueue} className="controls-row">
            <input
              type="text"
              className="input mono"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter number or text (e.g. 15)"
              aria-label="Queue element value"
              style={{ flex: '1 1 180px' }}
            />
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleFillRandom}
              title="Generate a sample value"
            >
              <Dices size={15} />
              Sample
            </button>
            <button type="submit" className="btn btn-primary">
              <LogIn size={15} />
              Enqueue
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleDequeue}>
              <LogOut size={15} />
              Dequeue
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleFront}>
              <Eye size={15} />
              Front
            </button>
            <button type="button" className="btn btn-danger" onClick={handleClear}>
              <Trash2 size={15} />
              Clear Queue
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleReset}>
              <RotateCcw size={15} />
              Reset
            </button>
          </form>

          {errorMsg && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Live Explanation */}
        <div className="live-explanation" role="status" aria-live="polite">
          <Sparkles size={19} color="var(--accent-secondary)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div className="live-explanation-label">Live Explanation Engine</div>
            <p className="live-explanation-text">{explanation}</p>
          </div>
        </div>

        {/* Queue Visualization */}
        <div className="ds-stage">
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            <span>← DEQUEUE EXIT (FRONT)</span>
            <span>ENQUEUE ENTRY (REAR) ←</span>
          </div>

          <div className="queue-lane-wrap">
            <div className="queue-lane" aria-label="Visual queue container">
              {items.length === 0 ? (
                <div className="ds-empty" style={{ width: '100%' }}>
                  Queue is empty. Enqueue a value above to add it at the rear.
                </div>
              ) : (
                items.map((val, idx) => {
                  const isFront = idx === 0;
                  const isRear = idx === items.length - 1;
                  return (
                    <div
                      key={`${idx}-${val}`}
                      className={`queue-item${isFront ? ' is-front' : ''}${
                        isRear ? ' is-rear' : ''
                      }${isFront && peekFront ? ' is-peeked' : ''}`}
                    >
                      <div className="queue-role-tags">
                        {isFront && <span className="queue-tag front">Front</span>}
                        {isRear && <span className="queue-tag rear">Rear</span>}
                        {!isFront && !isRear && (
                          <span style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                            #{idx}
                          </span>
                        )}
                      </div>
                      <span>{val}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Info & Operation History */}
      <aside className="card info-panel" aria-label="Queue state and history">
        <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Queue State</h3>

        <div className="metrics-list">
          <div className="metric-box">
            <div className="metric-box-label">Current Size</div>
            <div className="metric-box-val">{items.length}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Max Capacity</div>
            <div className="metric-box-val">{capacity}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Front Element</div>
            <div className="metric-box-val">{frontElement}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Rear Element</div>
            <div className="metric-box-val">{rearElement}</div>
          </div>
        </div>

        <div>
          <h4 style={{ margin: '4px 0 8px', fontSize: '0.9rem' }}>Operation History</h4>
          <div className="history-log">
            {history.map((entry) => (
              <div key={entry.id} className="history-entry">
                <span className="badge badge-cyan">{entry.op}</span>
                <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>
                  {entry.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
