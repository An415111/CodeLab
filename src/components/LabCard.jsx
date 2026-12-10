import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Layers, Search, CheckCircle2 } from 'lucide-react';

const LAB_ICONS = {
  sorting: BarChart3,
  structures: Layers,
  searching: Search,
};

export default function LabCard({ lab, isCompleted = false }) {
  const Icon = LAB_ICONS[lab.id] || BarChart3;

  return (
    <article className="lab-card">
      <div>
        <div className="lab-card-header">
          <div className={`lab-card-icon ${lab.accent}`} aria-hidden="true">
            <Icon size={21} />
          </div>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            {isCompleted && (
              <span className="badge badge-success">
                <CheckCircle2 size={12} />
                Practiced
              </span>
            )}
            <span
              className={`badge ${
                lab.difficulty === 'Beginner' ? 'badge-cyan' : 'badge-violet'
              }`}
            >
              {lab.difficulty}
            </span>
          </div>
        </div>

        <h3 className="lab-card-title">{lab.cardTitle}</h3>
        <p className="lab-card-desc">{lab.description}</p>

        <div className="lab-card-tags">
          {lab.concepts.map((concept) => (
            <span key={concept} className="badge badge-neutral">
              {concept}
            </span>
          ))}
        </div>
      </div>

      <Link to={lab.path} className="btn btn-primary" style={{ width: '100%' }}>
        <span>{lab.buttonText}</span>
        <ArrowRight size={16} />
      </Link>
    </article>
  );
}
