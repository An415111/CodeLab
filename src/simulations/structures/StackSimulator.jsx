import { useState } from 'react';
import {
  ArrowUpFromLine,
  ArrowDownToLine,
  Eye,
  Trash2,
  RotateCcw,
  Sparkles,
  AlertCircle,
  Dices,
} from 'lucide-react';
import { STRUCTURE_LIMITS, validateStructureValue } from '../../utils/validation';
import { useProgress } from '../../context/ProgressContext';

const INITIAL_STACK = ['10', '20', '30'];

export default function StackSimulator() {
  const { markSimulationCompleted } = useProgress();

  const [items, setItems] = useState(INITIAL_STACK);
  const [capacity, setCapacity] = useState(8);
  const [inputValue, setInputValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [peekedIndex, setPeekedIndex] = useState(null);
  const [explanation, setExplanation] = useState(
    'Stack initialized with 3 starter elements (10, 20, 30). Notice 30 sits at the TOP—try Push, Pop, or Peek!'
  );
  const [history, setHistory] = useState([
    { id: 1, op: 'INIT', detail: 'Starter stack [10, 20, 30]' },
  ]);

  const appendHistory = (op, detail) => {
    setHistory((prev) => [{ id: Date.now() + Math.random(), op, detail }, ...prev].slice(0, 20));
  };

  const handlePush = (e) => {
    e?.preventDefault();
    setPeekedIndex(null);

    const check = validateStructureValue(inputValue);
    if (!check.valid) {
      setErrorMsg(check.error);
      return;
    }

    if (items.length >= capacity) {
      setErrorMsg(
        `Stack Overflow! Maximum capacity of ${capacity} elements has been reached. Pop an item or increase capacity.`
      );
      setExplanation(
        `Push blocked: Stack Overflow because size (${items.length}) equals capacity (${capacity}).`
      );
      return;
    }

    setErrorMsg('');
    setItems((prev) => [...prev, check.value]);
    setInputValue('');
    setExplanation(
      `Element ${check.value} was pushed onto the top of the stack. Current size is ${items.length + 1}.`
    );
    appendHistory('PUSH', `Pushed "${check.value}" onto top`);
    markSimulationCompleted('stack');
  };

  const handlePop = () => {
    setPeekedIndex(null);

    if (items.length === 0) {
      setErrorMsg('Stack Underflow! Cannot pop because the stack is empty.');
      setExplanation('Pop failed: Stack Underflow occurs when trying to remove from an empty stack.');
      return;
    }

    const removed = items[items.length - 1];
    setErrorMsg('');
    setItems((prev) => prev.slice(0, -1));
    setExplanation(
      `Popped element ${removed} from the top of the stack (LIFO: Last In, First Out).`
    );
    appendHistory('POP', `Removed "${removed}" from top`);
    markSimulationCompleted('stack');
  };

  const handlePeek = () => {
    if (items.length === 0) {
      setErrorMsg('Empty Stack! There is no top element to peek at.');
      setExplanation('Peek failed because the stack has 0 elements.');
      return;
    }

    const topIdx = items.length - 1;
    const topVal = items[topIdx];
    setErrorMsg('');
    setPeekedIndex(topIdx);
    setExplanation(
      `Peeked at the top element: ${topVal}. Peek reads the top value without removing it from the stack.`
    );
    appendHistory('PEEK', `Top element is "${topVal}"`);
    markSimulationCompleted('stack');
  };

  const handleClear = () => {
    setPeekedIndex(null);
    setErrorMsg('');
    setItems([]);
    setExplanation('Cleared all elements from the stack. The stack is now empty (size 0).');
    appendHistory('CLEAR', 'Emptied the stack');
  };

  const handleReset = () => {
    setPeekedIndex(null);
    setErrorMsg('');
    setItems(INITIAL_STACK);
    setCapacity(8);
    setInputValue('');
    setExplanation(
      'Stack reset to starter state [10, 20, 30] with capacity 8.'
    );
    setHistory([{ id: Date.now(), op: 'RESET', detail: 'Restored starter stack' }]);
  };

  const handleCapacityChange = (nextCap) => {
    if (nextCap < items.length) {
      setErrorMsg(
        `Cannot lower capacity to ${nextCap} while the stack holds ${items.length} elements.`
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

  const topElement = items.length > 0 ? items[items.length - 1] : 'Empty';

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
              <h3 style={{ margin: 0, fontSize: '1.08rem' }}>Stack Simulator (LIFO)</h3>
              <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                A Stack is a linear data structure that follows LIFO (Last In, First Out).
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

          <form onSubmit={handlePush} className="controls-row">
            <input
              type="text"
              className="input mono"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter number or text (e.g. 25)"
              aria-label="Stack element value"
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
              <ArrowDownToLine size={15} />
              Push
            </button>
            <button type="button" className="btn btn-secondary" onClick={handlePop}>
              <ArrowUpFromLine size={15} />
              Pop
            </button>
            <button type="button" className="btn btn-secondary" onClick={handlePeek}>
              <Eye size={15} />
              Peek
            </button>
            <button type="button" className="btn btn-danger" onClick={handleClear}>
              <Trash2 size={15} />
              Clear Stack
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

        {/* Vertical Stack Visual */}
        <div className="ds-stage">
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            OPEN END (TOP — Push & Pop happen here)
          </div>

          <div className="stack-bucket" aria-label="Visual stack container">
            {items.length === 0 ? (
              <div className="ds-empty">
                Stack is empty. Push a value above to add it to the top.
              </div>
            ) : (
              items.map((val, idx) => {
                const isTop = idx === items.length - 1;
                const isPeeked = peekedIndex === idx;
                return (
                  <div
                    key={`${idx}-${val}`}
                    className={`stack-item${isTop ? ' is-top' : ''}${
                      isPeeked ? ' is-peeked' : ''
                    }`}
                  >
                    <span>{val}</span>
                    {isTop && <span className="stack-top-tag">TOP</span>}
                  </div>
                );
              })
            )}
          </div>

          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            CLOSED BASE (Index 0)
          </div>
        </div>
      </div>

      {/* Info & Operation History */}
      <aside className="card info-panel" aria-label="Stack state and history">
        <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Stack State</h3>

        <div className="metrics-list">
          <div className="metric-box">
            <div className="metric-box-label">Current Size</div>
            <div className="metric-box-val">{items.length}</div>
          </div>
          <div className="metric-box">
            <div className="metric-box-label">Max Capacity</div>
            <div className="metric-box-val">{capacity}</div>
          </div>
          <div className="metric-box" style={{ gridColumn: '1 / -1' }}>
            <div className="metric-box-label">Top Element</div>
            <div className="metric-box-val">{topElement}</div>
          </div>
        </div>

        <div>
          <h4 style={{ margin: '4px 0 8px', fontSize: '0.9rem' }}>Operation History</h4>
          <div className="history-log">
            {history.map((entry) => (
              <div key={entry.id} className="history-entry">
                <span className="badge badge-violet">{entry.op}</span>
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
