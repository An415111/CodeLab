import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Info, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ThemeToggle from '../components/ThemeToggle';
import Modal from '../components/Modal';
import { useProgress } from '../context/ProgressContext';

export default function Settings({ theme, onToggleTheme }) {
  const {
    settings,
    osReducedMotion,
    metrics,
    updateSettings,
    resetProgress,
  } = useProgress();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [resetBanner, setResetBanner] = useState(false);

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmOpen(false);
    setResetBanner(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Workspace Preferences"
        title="Settings"
        subtitle="Customize theme, simulation animations, accessibility motion preferences, and local learning data."
      />

      {resetBanner && (
        <div className="alert alert-success" role="status" style={{ marginBottom: '18px' }}>
          <span>Your local learning progress has been reset cleanly.</span>
        </div>
      )}

      <div className="card settings-list">
        <div className="settings-row">
          <div>
            <h4>Color Theme</h4>
            <p>
              Switch between CodeLab’s dark-first studio mode and high-contrast light mode.
              Current theme: <strong>{theme === 'dark' ? 'Dark' : 'Light'}</strong>.
            </p>
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        <div className="settings-row">
          <div>
            <h4>Simulation Animations</h4>
            <p>
              Enable smooth visual transitions for sorting bars, stack pushes, and search highlights.
            </p>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${
              settings.animationsEnabled ? 'btn-primary' : 'btn-secondary'
            }`}
            aria-pressed={settings.animationsEnabled}
            onClick={() =>
              updateSettings({ animationsEnabled: !settings.animationsEnabled })
            }
          >
            {settings.animationsEnabled ? 'Animations On' : 'Animations Off'}
          </button>
        </div>

        <div className="settings-row">
          <div>
            <h4>Reduced Motion Preference</h4>
            <p>
              Control motion behavior. Your operating system currently reports:{' '}
              <strong>
                {osReducedMotion ? 'Reduce motion enabled' : 'Standard motion'}
              </strong>
              .
            </p>
          </div>
          <select
            className="select"
            aria-label="Reduced motion preference"
            value={settings.reducedMotion}
            onChange={(e) => updateSettings({ reducedMotion: e.target.value })}
          >
            <option value="system">Follow OS Preference</option>
            <option value="on">Always Reduce Motion</option>
            <option value="off">Allow Full Motion</option>
          </select>
        </div>

        <div className="settings-row">
          <div>
            <h4>Reset Learning Progress</h4>
            <p>
              Clear all locally saved simulation completions, experiment checkmarks, and quiz scores.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            disabled={!metrics.hasStarted}
            onClick={() => setConfirmOpen(true)}
          >
            <RotateCcw size={14} />
            Reset Progress
          </button>
        </div>

        <div className="settings-row">
          <div>
            <h4>About CodeLab</h4>
            <p>
              Interactive Learning Simulator built for PromptWars × 7BLOCKS. Runs 100% client-side
              without external APIs.
            </p>
          </div>
          <Link to="/about" className="btn btn-secondary btn-sm">
            <Info size={14} />
            View About Page
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <Modal
        isOpen={confirmOpen}
        title="Confirm Progress Reset"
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
              Reset Progress
            </button>
          </>
        }
      >
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Are you sure you want to erase all saved simulation, experiment, and quiz progress from
          this browser?
        </p>
      </Modal>
    </div>
  );
}
