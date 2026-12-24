import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { CITY_SPORTS_ARENA_PROFILE } from '../../data/mock-venue-dashboard';
import {
  CALENDAR_DAYS,
  CALENDAR_MONTHS,
  CALENDAR_TIME_SLOTS,
  CALENDAR_WEEKS,
} from '../../types/venue-dashboard';
import type {
  CalendarDay,
  CalendarMonth,
  CalendarSlotId,
  CalendarWeek,
} from '../../types/venue-dashboard';
import {
  CheckIcon,
  CloseIcon,
  MailIcon,
  PhoneIcon,
  PlusIcon,
  SearchIcon,
  StarOutlineIcon,
} from './icons';

const GALLERY_FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#14213d"/>
          <stop offset="100%" stop-color="#0f2f2b"/>
        </linearGradient>
      </defs>
      <rect width="600" height="420" fill="url(#bg)"/>
      <rect x="64" y="64" width="472" height="292" rx="12" fill="none" stroke="#10b981" stroke-opacity="0.45" stroke-width="3"/>
      <line x1="300" y1="64" x2="300" y2="356" stroke="#10b981" stroke-opacity="0.35" stroke-width="2.5"/>
      <circle cx="300" cy="210" r="48" fill="none" stroke="#10b981" stroke-opacity="0.45" stroke-width="2.5"/>
    </svg>`,
  );

function StreetMapVisual() {
  return (
    <svg
      viewBox="0 0 720 420"
      className="sporteo-map-svg"
      role="img"
      aria-label="Map showing City Sports Arena in Downtown Area"
    >
      <rect width="720" height="420" fill="#EAE6DF" />

      <polygon points="350,0 440,0 420,90 340,85" fill="#CFE5B8" />
      <polygon points="560,115 720,100 720,255 570,245" fill="#D5E8BF" />
      <polygon points="0,255 95,245 105,360 0,380" fill="#D5E8BF" />
      <rect x="195" y="135" width="90" height="60" rx="6" fill="#E1DFD7" />

      <path
        d="M 425 0 C 445 75, 455 150, 480 230 C 500 295, 535 355, 565 420 L 590 420 C 558 350, 520 290, 502 225 C 478 148, 468 72, 448 0 Z"
        fill="#AADAFF"
      />

      <g stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M 40 0 L 18 420" />
        <path d="M 98 0 L 74 420" />
        <path d="M 162 0 L 138 420" />
        <path d="M 225 0 L 200 420" />
        <path d="M 285 0 L 265 420" />
        <path d="M 355 0 L 330 420" />
        <path d="M 520 0 L 495 420" />
        <path d="M 605 0 L 580 420" />

        <path d="M 0 58 L 720 42" />
        <path d="M 0 118 L 720 102" />
        <path d="M 0 175 L 720 165" />
        <path d="M 0 232 L 720 218" />
        <path d="M 0 340 L 720 330" />
      </g>

      <g stroke="#F7F5F0" strokeWidth="3" fill="none">
        <path d="M 120 120 L 340 120" />
        <path d="M 105 280 L 460 272" />
        <path d="M 480 140 L 720 190" />
        <path d="M 495 250 L 720 310" />
      </g>

      <path
        d="M 0 220 C 140 270, 320 300, 720 365"
        stroke="#FCD68A"
        strokeWidth="10"
        fill="none"
      />
      <path
        d="M 0 220 C 140 270, 320 300, 720 365"
        stroke="#FFF4D6"
        strokeWidth="6"
        fill="none"
      />

      <path
        d="M 330 0 L 435 160 L 660 420"
        stroke="#FCD68A"
        strokeWidth="9"
        fill="none"
      />
      <path
        d="M 330 0 L 435 160 L 660 420"
        stroke="#FFF4D6"
        strokeWidth="5"
        fill="none"
      />

      <g fill="#6B7280" fontSize="11" fontFamily="system-ui, sans-serif" fontWeight="500">
        <text x="58" y="138">Lago Terminos</text>
        <text x="45" y="182" fontSize="10" letterSpacing="1.2" fill="#4B5563">
          DOS LAGOS
        </text>
        <text x="150" y="218" fontSize="10" fill="#4B5563">
          Grupo Modelo
        </text>
        <text x="130" y="242" fontSize="11" letterSpacing="1.4" fill="#4B5563">
          GRANADA
        </text>
        <text x="365" y="195">Laguna de Mayrán</text>
        <text x="465" y="112">Laguna San Cristóbal</text>
        <text x="115" y="294" transform="rotate(11 115 294)" fill="#52525B">
          Av. Río San Joaquín
        </text>
        <text x="275" y="346" fill="#52525B">
          Av Ejército Nacional
        </text>
        <text x="400" y="102" transform="rotate(52 400 102)" fill="#52525B">
          Av. Marina Nacional
        </text>
      </g>

      <g fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="700">
        <rect x="364" y="245" width="16" height="16" rx="3" fill="#2563EB" />
        <text x="369" y="256" fill="#FFFFFF">
          4
        </text>
        <rect x="374" y="378" width="16" height="16" rx="3" fill="#2563EB" />
        <text x="379" y="389" fill="#FFFFFF">
          3
        </text>
      </g>

      <g transform="translate(310, 212)">
        <circle cx="0" cy="0" r="18" fill="#10B981" fillOpacity="0.22" />
        <path
          d="M0 -20 C-9 -20 -16 -13 -16 -4 C-16 8 0 22 0 22 C0 22 16 8 16 -4 C16 -13 9 -20 0 -20 Z"
          fill="#10B981"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle cx="0" cy="-4" r="5" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

interface VenueProfileViewProps {
  onCreateBookingRequest: (params: {
    requesterName: string;
    venueName: string;
    month: CalendarMonth;
    week: CalendarWeek;
    day: CalendarDay;
    slotId: CalendarSlotId;
  }) => void;
  onNotify: (message: string) => void;
}

export function VenueProfileView({
  onCreateBookingRequest,
  onNotify,
}: VenueProfileViewProps) {
  const venue = CITY_SPORTS_ARENA_PROFILE;
  const [globalSearch, setGlobalSearch] = useState('');
  const [facilitySearch, setFacilitySearch] = useState('');
  const [selectedFacilityIds, setSelectedFacilityIds] = useState<string[]>([]);
  const [lightboxImage, setLightboxImage] = useState<{
    alt: string;
    imageUrl: string;
  } | null>(null);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [requesterName, setRequesterName] = useState('');
  const [bookingMonth, setBookingMonth] = useState<CalendarMonth>('JAN');
  const [bookingWeek, setBookingWeek] = useState<CalendarWeek>(1);
  const [bookingDay, setBookingDay] = useState<CalendarDay>('WED');
  const [bookingSlotId, setBookingSlotId] = useState<CalendarSlotId>('08:00-09:00');

  const filteredFacilities = useMemo(() => {
    const query = (facilitySearch || globalSearch).trim().toLowerCase();
    if (!query) return venue.facilities;
    return venue.facilities.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.priceLabel.toLowerCase().includes(query),
    );
  }, [venue.facilities, facilitySearch, globalSearch]);

  const filteredReviews = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();
    if (!query) return venue.reviews;
    return venue.reviews.filter(
      (rev) =>
        rev.authorName.toLowerCase().includes(query) ||
        rev.comment.toLowerCase().includes(query),
    );
  }, [venue.reviews, globalSearch]);

  const toggleFacility = (id: string, name: string) => {
    setSelectedFacilityIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        onNotify(`Removed "${name}" from booking add-ons`);
        return prev.filter((item) => item !== id);
      }
      onNotify(`Added "${name}" to booking add-ons`);
      return [...prev, id];
    });
  };

  const handleShare = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
      onNotify(`Copied link for ${venue.name}`);
    } catch {
      onNotify(`Share link ready for ${venue.name}`);
    }
  };

  const handleConfirmBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!requesterName.trim()) return;

    onCreateBookingRequest({
      requesterName: requesterName.trim(),
      venueName: venue.name,
      month: bookingMonth,
      week: bookingWeek,
      day: bookingDay,
      slotId: bookingSlotId,
    });

    setRequesterName('');
    setIsBookModalOpen(false);
  };

  const selectedFacilities = venue.facilities.filter((f) =>
    selectedFacilityIds.includes(f.id),
  );

  return (
    <div className="sporteo-dashboard-stack">
      <div className="sporteo-header-card">
        <h1 className="sporteo-header-title">Venue Profile</h1>

        <div className="sporteo-search-wrap">
          <input
            type="search"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search resources, members, bookings..."
            aria-label="Search resources, members, bookings"
            className="sporteo-search-input"
          />
          <SearchIcon className="sporteo-search-icon" />
        </div>
      </div>

      <div className="sporteo-profile-hero">
        <div>
          <h2 className="sporteo-profile-title">{venue.name}</h2>
          <p className="sporteo-profile-subtitle">{venue.subtitle}</p>
        </div>

        <div className="sporteo-profile-actions-col">
          <button
            type="button"
            onClick={() => onNotify('Verification checklist is up to date')}
            className="sporteo-btn-verify-pill"
          >
            Complete verification
          </button>

          <div className="sporteo-profile-cta-row">
            <button type="button" onClick={handleShare} className="sporteo-btn-share">
              Share
            </button>
            <button
              type="button"
              onClick={() => setIsBookModalOpen(true)}
              className="sporteo-btn-book-now"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      <div className="sporteo-profile-grid">
        <div className="sporteo-profile-col">
          <section aria-label="Venue Gallery">
            <h3 className="sporteo-profile-heading">Gallery</h3>
            <div className="sporteo-gallery-grid">
              {venue.gallery.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxImage(photo)}
                  className="sporteo-gallery-item"
                  aria-label={`Preview ${photo.alt}`}
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.alt}
                    onError={(e) => {
                      e.currentTarget.src = GALLERY_FALLBACK_SVG;
                    }}
                  />
                </button>
              ))}
            </div>
          </section>

          <section aria-label="Venue Location">
            <h3 className="sporteo-profile-heading">Location</h3>
            <div className="sporteo-map-card">
              <StreetMapVisual />
            </div>
          </section>

          <section aria-label="Facilities" className="sporteo-facilities-wrap">
            <div className="sporteo-header-card">
              <h3 className="sporteo-header-title">Facilities</h3>
              <div className="sporteo-search-wrap sporteo-search-wrap--sm">
                <input
                  type="search"
                  value={facilitySearch}
                  onChange={(e) => setFacilitySearch(e.target.value)}
                  placeholder="Search for facilities ..."
                  aria-label="Search for facilities"
                  className="sporteo-search-input"
                />
              </div>
            </div>

            <div className="sporteo-facilities-subbar">Recommended Facilities</div>

            {filteredFacilities.length === 0 ? (
              <div className="sporteo-empty-box">
                <p className="sporteo-empty-title">No matching facilities found</p>
                <p className="sporteo-empty-sub">
                  Try clearing your facility search filter.
                </p>
              </div>
            ) : (
              <div className="sporteo-facilities-list">
                {filteredFacilities.map((facility) => {
                  const isAdded = selectedFacilityIds.includes(facility.id);

                  return (
                    <article key={facility.id} className="sporteo-facility-card">
                      <div className="sporteo-facility-info">
                        <h4 className="sporteo-facility-name">{facility.name}</h4>
                        <p className="sporteo-facility-desc">{facility.description}</p>
                        <p className="sporteo-facility-price">{facility.priceLabel}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleFacility(facility.id, facility.name)}
                        aria-label={
                          isAdded
                            ? `Remove ${facility.name}`
                            : `Add ${facility.name}`
                        }
                        className={`sporteo-facility-add-btn ${
                          isAdded ? 'sporteo-facility-add-btn--added' : ''
                        }`}
                      >
                        {isAdded ? (
                          <CheckIcon className="sporteo-icon-sm" />
                        ) : (
                          <PlusIcon className="sporteo-icon-sm" />
                        )}
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        <div className="sporteo-profile-col">
          <section className="sporteo-profile-card" aria-label="About Us">
            <h3 className="sporteo-profile-card-title">About Us</h3>
            <p className="sporteo-profile-about">{venue.aboutUs}</p>
          </section>

          <section className="sporteo-profile-card" aria-label="Contact & Hours">
            <h3 className="sporteo-profile-card-title">Contact &amp; Hours</h3>

            <div className="sporteo-contact-list">
              <a href={`tel:${venue.phone}`} className="sporteo-contact-row">
                <PhoneIcon className="sporteo-contact-icon" />
                <span>{venue.phone}</span>
              </a>
              <a href={`mailto:${venue.email}`} className="sporteo-contact-row">
                <MailIcon className="sporteo-contact-icon" />
                <span>{venue.email}</span>
              </a>
            </div>

            <p className="sporteo-hours-heading">{venue.openingHoursNote}</p>

            <div className="sporteo-hours-list">
              {venue.operatingHours.map((slot) => (
                <div key={slot.days} className="sporteo-hours-row">
                  <span className="sporteo-hours-days">{slot.days}</span>
                  <span className="sporteo-hours-square" aria-hidden="true" />
                  <span className="sporteo-hours-time">{slot.hours}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="sporteo-profile-card" aria-label="Customer Reviews">
            <h3 className="sporteo-profile-card-title">Customer Reviews</h3>

            <div className="sporteo-reviews-summary">
              <StarOutlineIcon className="sporteo-star-outline" />
              <span className="sporteo-rating-score">{venue.rating.toFixed(1)}</span>
              <span className="sporteo-rating-reviews">
                ({venue.reviewCount} reviews)
              </span>
            </div>

            <div className="sporteo-reviews-list">
              {filteredReviews.map((review) => (
                <article key={review.id} className="sporteo-review-item">
                  <div className="sporteo-review-header">
                    <div className="sporteo-review-author-wrap">
                      <div className="sporteo-review-avatar">{review.initials}</div>
                      <div>
                        <p className="sporteo-review-author">{review.authorName}</p>
                        <p className="sporteo-review-time">{review.timeAgo}</p>
                      </div>
                    </div>

                    <div
                      className="sporteo-review-stars"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <StarOutlineIcon
                          key={idx}
                          className="sporteo-star-outline-sm"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="sporteo-review-comment">{review.comment}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      {lightboxImage && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <div className="sporteo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sporteo-modal-header">
              <h3 className="sporteo-modal-title">{lightboxImage.alt}</h3>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="sporteo-close-btn sporteo-close-btn--always"
                aria-label="Close image preview"
              >
                <CloseIcon className="sporteo-icon-md" />
              </button>
            </div>
            <div className="sporteo-lightbox-frame">
              <img
                src={lightboxImage.imageUrl}
                alt={lightboxImage.alt}
                onError={(e) => {
                  e.currentTarget.src = GALLERY_FALLBACK_SVG;
                }}
              />
            </div>
          </div>
        </div>
      )}

      {isBookModalOpen && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-venue-title"
        >
          <div className="sporteo-modal sporteo-modal--sm">
            <div className="sporteo-modal-header">
              <h3 id="book-venue-title" className="sporteo-modal-title">
                Book {venue.name}
              </h3>
              <button
                type="button"
                onClick={() => setIsBookModalOpen(false)}
                className="sporteo-close-btn sporteo-close-btn--always"
                aria-label="Close booking modal"
              >
                <CloseIcon className="sporteo-icon-md" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="sporteo-form">
              <div>
                <label className="sporteo-field-label">Customer / Team Name</label>
                <input
                  type="text"
                  required
                  value={requesterName}
                  onChange={(e) => setRequesterName(e.target.value)}
                  placeholder="e.g. A. Perera"
                  className="sporteo-input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                <div>
                  <label className="sporteo-field-label">Month</label>
                  <select
                    value={bookingMonth}
                    onChange={(e) => setBookingMonth(e.target.value as CalendarMonth)}
                    className="sporteo-input"
                  >
                    {CALENDAR_MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="sporteo-field-label">Week</label>
                  <select
                    value={bookingWeek}
                    onChange={(e) =>
                      setBookingWeek(Number(e.target.value) as CalendarWeek)
                    }
                    className="sporteo-input"
                  >
                    {CALENDAR_WEEKS.map((w) => (
                      <option key={w} value={w}>
                        Week {w}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="sporteo-field-label">Day</label>
                  <select
                    value={bookingDay}
                    onChange={(e) => setBookingDay(e.target.value as CalendarDay)}
                    className="sporteo-input"
                  >
                    {CALENDAR_DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="sporteo-field-label">Time Slot</label>
                <select
                  value={bookingSlotId}
                  onChange={(e) => setBookingSlotId(e.target.value as CalendarSlotId)}
                  className="sporteo-input"
                >
                  {CALENDAR_TIME_SLOTS.map((slot) => (
                    <option key={slot.id} value={slot.id}>
                      {slot.label}
                    </option>
                  ))}
                </select>
              </div>

              {selectedFacilities.length > 0 && (
                <div>
                  <span className="sporteo-field-label">Selected Facilities</span>
                  <div className="sporteo-selected-addons">
                    {selectedFacilities.map((item) => (
                      <div key={item.id} className="sporteo-addon-pill">
                        <span>{item.name}</span>
                        <span>{item.priceLabel}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="sporteo-form-actions">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="sporteo-btn-cancel"
                >
                  Cancel
                </button>
                <button type="submit" className="sporteo-btn-book-now">
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
