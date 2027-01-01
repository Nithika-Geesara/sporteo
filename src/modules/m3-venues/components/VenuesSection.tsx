import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { VenueItem } from '../types/venue-dashboard';
import { CloseIcon, MapPinIcon, SportUserIcon, StarIcon } from './icons';

interface VenuesSectionProps {
  venues: VenueItem[];
  onAddVenue: (venue: Omit<VenueItem, 'id' | 'rating' | 'reviewCount'>) => void;
}

const DEFAULT_FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f3d2e"/>
          <stop offset="100%" stop-color="#102542"/>
        </linearGradient>
      </defs>
      <rect width="600" height="320" fill="url(#g)"/>
      <rect x="60" y="50" width="480" height="220" rx="8" fill="none" stroke="#10b981" stroke-opacity="0.45" stroke-width="3"/>
      <line x1="300" y1="50" x2="300" y2="270" stroke="#10b981" stroke-opacity="0.45" stroke-width="3"/>
      <circle cx="300" cy="160" r="36" fill="none" stroke="#10b981" stroke-opacity="0.45" stroke-width="3"/>
    </svg>`,
  );

export function VenuesSection({ venues, onAddVenue }: VenuesSectionProps) {
  const navigate = useNavigate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [sport, setSport] = useState('Badminton');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim()) return;

    onAddVenue({
      name: name.trim(),
      location: location.trim(),
      sport: sport.trim() || 'Badminton',
      imageUrl: imageUrl.trim() || DEFAULT_FALLBACK_SVG,
    });

    setName('');
    setLocation('');
    setSport('Badminton');
    setImageUrl('');
    setIsAddModalOpen(false);
  };

  return (
    <>
      <section aria-label="Venues" className="sporteo-panel">
        <div className="sporteo-panel-header">
          <h2 className="sporteo-panel-title">Venues</h2>
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="sporteo-btn-add"
          >
            Add
          </button>
        </div>

        {venues.length === 0 ? (
          <div className="sporteo-empty-box">
            <p className="sporteo-empty-title">No matching venues found</p>
            <p className="sporteo-empty-sub">
              Try adjusting your search query or add a new venue.
            </p>
          </div>
        ) : (
          <div className="sporteo-venues-grid">
            {venues.map((venue) => (
              <article
                key={venue.id}
                onClick={() => navigate('/venues/profiles')}
                className="sporteo-venue-card"
              >
                <div className="sporteo-venue-thumb">
                  <img
                    src={venue.imageUrl}
                    alt={venue.name}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_FALLBACK_SVG;
                    }}
                  />
                </div>

                <h3 className="sporteo-venue-title">{venue.name}</h3>

                <div className="sporteo-venue-location">
                  <MapPinIcon className="sporteo-location-icon" />
                  <span className="sporteo-meta-text">{venue.location}</span>
                </div>

                <div className="sporteo-sport-pill">
                  <SportUserIcon className="sporteo-icon-sm" />
                  <span>{venue.sport}</span>
                </div>

                <div className="sporteo-rating-row">
                  <StarIcon className="sporteo-star-icon" />
                  <span className="sporteo-rating-score">{venue.rating.toFixed(1)}</span>
                  <span className="sporteo-rating-reviews">
                    ({venue.reviewCount} reviews)
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {isAddModalOpen && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-venue-title"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="sporteo-modal sporteo-modal--sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sporteo-modal-header">
              <h3 id="add-venue-title" className="sporteo-modal-title">
                Add New Venue
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="sporteo-close-btn sporteo-close-btn--always"
                aria-label="Close add venue modal"
              >
                <CloseIcon className="sporteo-icon-md" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="sporteo-form">
              <div>
                <label className="sporteo-field-label">Venue Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Futsal Arena B"
                  className="sporteo-input"
                />
              </div>

              <div>
                <label className="sporteo-field-label">Location</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Kandy, Sri Lanka"
                  className="sporteo-input"
                />
              </div>

              <div>
                <label className="sporteo-field-label">Sport Category</label>
                <select
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                  className="sporteo-input"
                >
                  <option value="Badminton">Badminton</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Swimming">Swimming</option>
                  <option value="Futsal">Futsal</option>
                  <option value="Tennis">Tennis</option>
                </select>
              </div>

              <div>
                <label className="sporteo-field-label">Cover Image URL (optional)</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="sporteo-input"
                />
              </div>

              <div className="sporteo-form-actions">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="sporteo-btn-cancel"
                >
                  Cancel
                </button>
                <button type="submit" className="sporteo-btn-add">
                  Save Venue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
