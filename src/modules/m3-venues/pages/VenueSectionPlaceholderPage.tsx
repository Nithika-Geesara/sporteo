import { Link } from 'react-router-dom';

interface VenueSectionPlaceholderPageProps {
  title: string;
}

export function VenueSectionPlaceholderPage({ title }: VenueSectionPlaceholderPageProps) {
  return (
    <div className="sporteo-dashboard-stack">
      <div className="sporteo-header-card">
        <h1 className="sporteo-header-title">{title}</h1>
        <Link to="/venues" className="sporteo-btn-viewall">
          Back to Dashboard
        </Link>
      </div>

      <section className="sporteo-panel">
        <div className="sporteo-empty-box">
          <p className="sporteo-empty-title">{title} view</p>
          <p className="sporteo-empty-sub">
            Ready for the next step inside Module 3 (src/modules/m3-venues).
          </p>
        </div>
      </section>
    </div>
  );
}
