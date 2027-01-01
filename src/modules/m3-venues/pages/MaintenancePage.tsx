import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  CalendarIcon,
  ClockIcon,
  CloseIcon,
  CogIcon,
  HomeArenaIcon,
  SearchIcon,
} from '../components/icons';
import { useVenueOperations } from '../context/venue-operations-context';
import type { MaintenanceRecord } from '../types/venue-dashboard';

function formatSlashDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function MaintenancePage() {
  const {
    venues,
    maintenanceRecords,
    createMaintenanceEstimation,
    completeMaintenanceWork,
  } = useVenueOperations();

  const [searchQuery, setSearchQuery] = useState('');
  const [arenaName, setArenaName] = useState('');
  const [reason, setReason] = useState('');
  const [startDateIso, setStartDateIso] = useState('2026-08-12');
  const [workingHours, setWorkingHours] = useState('');
  const [estimatedDays, setEstimatedDays] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [employeeDetails, setEmployeeDetails] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<MaintenanceRecord | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRecords = useMemo(() => {
    if (!normalizedQuery) return maintenanceRecords;
    return maintenanceRecords.filter(
      (item) =>
        item.arenaName.toLowerCase().includes(normalizedQuery) ||
        item.reason.toLowerCase().includes(normalizedQuery) ||
        item.dateLabel.toLowerCase().includes(normalizedQuery) ||
        item.employeeDetails.toLowerCase().includes(normalizedQuery),
    );
  }, [maintenanceRecords, normalizedQuery]);

  const ongoingRecords = useMemo(
    () => filteredRecords.filter((item) => item.status === 'ongoing'),
    [filteredRecords],
  );

  const completedRecords = useMemo(
    () => filteredRecords.filter((item) => item.status === 'completed'),
    [filteredRecords],
  );

  const handleSubmitEstimation = (e: FormEvent) => {
    e.preventDefault();
    if (!arenaName.trim() || !reason.trim()) return;

    createMaintenanceEstimation({
      arenaName,
      reason,
      startDateIso,
      workingHours: workingHours || '08:00 AM - 05:00 PM',
      estimatedDays,
      estimatedCost,
      employeeDetails,
      additionalDetails,
    });

    setArenaName('');
    setReason('');
    setStartDateIso('2026-08-12');
    setWorkingHours('');
    setEstimatedDays('');
    setEstimatedCost('');
    setEmployeeDetails('');
    setAdditionalDetails('');
  };

  const activeModalRecord = selectedRecord
    ? maintenanceRecords.find((item) => item.id === selectedRecord.id) ?? selectedRecord
    : null;

  return (
    <div className="sporteo-dashboard-stack">
      {/* Header Bar */}
      <div className="sporteo-header-card">
        <h1 className="sporteo-header-title">Maintenance</h1>

        <div className="sporteo-search-wrap">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search maintenance, arena, reason..."
            aria-label="Search maintenance records"
            className="sporteo-search-input"
          />
          <SearchIcon className="sporteo-search-icon" />
        </div>
      </div>

      {/* Maintenance Estimation Form Panel */}
      <section aria-label="Maintenance Estimation" className="sporteo-panel">
        <div className="sporteo-maint-pill-title">Maintenance Estimation</div>

        <form onSubmit={handleSubmitEstimation} className="sporteo-maint-form-grid">
          {/* Row 1 Left: Arena Name */}
          <div>
            <input
              type="text"
              required
              list="m3-arena-suggestions"
              value={arenaName}
              onChange={(e) => setArenaName(e.target.value)}
              placeholder="Arena name"
              aria-label="Arena name"
              className="sporteo-maint-input"
            />
            <datalist id="m3-arena-suggestions">
              {venues.map((v) => (
                <option key={v.id} value={v.name} />
              ))}
              <option value="Star Shuttle arena" />
              <option value="DashGo Court" />
              <option value="City Sports Arena" />
            </datalist>
          </div>

          {/* Row 1 Right: Starting Date + Working Hours */}
          <div className="sporteo-maint-schedule-row">
            <span className="sporteo-maint-schedule-label">Starting Date</span>

            <label className="sporteo-maint-date-pill">
              <CalendarIcon className="sporteo-icon-sm" />
              <span className="sporteo-maint-date-text">
                {formatSlashDate(startDateIso)}
              </span>
              <input
                type="date"
                value={startDateIso}
                onChange={(e) => setStartDateIso(e.target.value)}
                aria-label="Starting Date"
                className="sporteo-maint-date-native"
              />
            </label>

            <div className="sporteo-maint-hours-pill">
              <ClockIcon className="sporteo-icon-sm sporteo-maint-hours-icon" />
              <select
                value={workingHours}
                onChange={(e) => setWorkingHours(e.target.value)}
                aria-label="Working Hours"
                className="sporteo-maint-hours-select"
              >
                <option value="">Working Hours</option>
                <option value="06:00 AM - 02:00 PM">06:00 AM - 02:00 PM</option>
                <option value="08:00 AM - 05:00 PM">08:00 AM - 05:00 PM</option>
                <option value="09:00 AM - 06:00 PM">09:00 AM - 06:00 PM</option>
                <option value="02:00 PM - 10:00 PM">02:00 PM - 10:00 PM</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <input
            type="text"
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Maintenance reason"
            aria-label="Maintenance reason"
            className="sporteo-maint-input"
          />
          <input
            type="text"
            value={estimatedCost}
            onChange={(e) => setEstimatedCost(e.target.value)}
            placeholder="Estimated Cost"
            aria-label="Estimated Cost"
            className="sporteo-maint-input"
          />

          {/* Row 3 */}
          <input
            type="text"
            value={estimatedDays}
            onChange={(e) => setEstimatedDays(e.target.value)}
            placeholder="estimated days"
            aria-label="Estimated days"
            className="sporteo-maint-input"
          />
          <input
            type="text"
            value={additionalDetails}
            onChange={(e) => setAdditionalDetails(e.target.value)}
            placeholder="Additional Details"
            aria-label="Additional Details"
            className="sporteo-maint-input"
          />

          {/* Row 4 */}
          <input
            type="text"
            value={employeeDetails}
            onChange={(e) => setEmployeeDetails(e.target.value)}
            placeholder="Employee details"
            aria-label="Employee details"
            className="sporteo-maint-input"
          />
          <button type="submit" className="sporteo-maint-submit-btn">
            Send the Estimation to start
          </button>
        </form>
      </section>

      {/* On going Maintenance Panel */}
      <section aria-label="On going Maintenance" className="sporteo-panel">
        <div className="sporteo-maint-section-head">
          <div className="sporteo-maint-pill-title sporteo-maint-pill-title--inline">
            On going Maintenance
          </div>
          <span className="sporteo-panel-count">{ongoingRecords.length} active</span>
        </div>

        {ongoingRecords.length === 0 ? (
          <div className="sporteo-empty-box">
            <p className="sporteo-empty-title">No ongoing maintenance tasks</p>
            <p className="sporteo-empty-sub">
              Submit a new maintenance estimation above to begin tracking work.
            </p>
          </div>
        ) : (
          <div className="sporteo-maint-cards-grid">
            {ongoingRecords.map((item) => (
              <article key={item.id} className="sporteo-maint-card">
                <div className="sporteo-meta-list sporteo-meta-list--flush">
                  <div className="sporteo-meta-row">
                    <HomeArenaIcon className="sporteo-meta-icon" />
                    <span className="sporteo-meta-text">{item.arenaName}</span>
                  </div>
                  <div className="sporteo-meta-row">
                    <CogIcon className="sporteo-meta-icon" />
                    <span className="sporteo-meta-text">{item.reason}</span>
                  </div>
                  <div className="sporteo-meta-row">
                    <CalendarIcon className="sporteo-meta-icon" />
                    <span>{item.dateLabel}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedRecord(item)}
                  className="sporteo-maint-details-btn"
                >
                  View more details
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Completed Works Panel */}
      <section aria-label="Completed works" className="sporteo-panel">
        <div className="sporteo-maint-section-head">
          <div className="sporteo-maint-pill-title sporteo-maint-pill-title--inline">
            Completed works
          </div>
          <span className="sporteo-panel-count">{completedRecords.length} completed</span>
        </div>

        {completedRecords.length === 0 ? (
          <div className="sporteo-empty-box">
            <p className="sporteo-empty-title">No completed maintenance works found</p>
            <p className="sporteo-empty-sub">
              Completed maintenance tasks will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="sporteo-maint-cards-grid">
            {completedRecords.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedRecord(item)}
                className="sporteo-maint-card sporteo-maint-card--completed"
              >
                <div className="sporteo-meta-list sporteo-meta-list--flush">
                  <div className="sporteo-meta-row">
                    <HomeArenaIcon className="sporteo-meta-icon" />
                    <span className="sporteo-meta-text">{item.arenaName}</span>
                  </div>
                  <div className="sporteo-meta-row">
                    <CogIcon className="sporteo-meta-icon" />
                    <span className="sporteo-meta-text">{item.reason}</span>
                  </div>
                  <div className="sporteo-meta-row">
                    <CalendarIcon className="sporteo-meta-icon" />
                    <span>{item.dateLabel}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Maintenance Details Modal */}
      {activeModalRecord && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="maint-detail-title"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="sporteo-modal sporteo-modal--sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sporteo-modal-header">
              <div>
                <h3 id="maint-detail-title" className="sporteo-modal-title">
                  {activeModalRecord.arenaName}
                </h3>
                <p className="sporteo-modal-sub">{activeModalRecord.reason}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="sporteo-close-btn sporteo-close-btn--always"
                aria-label="Close maintenance details"
              >
                <CloseIcon className="sporteo-icon-md" />
              </button>
            </div>

            <div className="sporteo-maint-detail-grid">
              <div className="sporteo-maint-detail-row">
                <span className="sporteo-maint-detail-label">Status</span>
                <span
                  className={`sporteo-badge ${
                    activeModalRecord.status === 'completed'
                      ? 'sporteo-badge--approved'
                      : 'sporteo-badge--pending'
                  }`}
                >
                  {activeModalRecord.status === 'completed' ? 'Completed' : 'On Going'}
                </span>
              </div>
              <div className="sporteo-maint-detail-row">
                <span className="sporteo-maint-detail-label">Starting Date</span>
                <span>{activeModalRecord.dateLabel}</span>
              </div>
              <div className="sporteo-maint-detail-row">
                <span className="sporteo-maint-detail-label">Working Hours</span>
                <span>{activeModalRecord.workingHours}</span>
              </div>
              <div className="sporteo-maint-detail-row">
                <span className="sporteo-maint-detail-label">Estimated Days</span>
                <span>{activeModalRecord.estimatedDays}</span>
              </div>
              <div className="sporteo-maint-detail-row">
                <span className="sporteo-maint-detail-label">Estimated Cost</span>
                <span>{activeModalRecord.estimatedCost}</span>
              </div>
              <div className="sporteo-maint-detail-row">
                <span className="sporteo-maint-detail-label">Employee Details</span>
                <span>{activeModalRecord.employeeDetails}</span>
              </div>
              <div className="sporteo-maint-detail-notes">
                <span className="sporteo-maint-detail-label">Additional Details</span>
                <p>{activeModalRecord.additionalDetails}</p>
              </div>
            </div>

            <div className="sporteo-form-actions">
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="sporteo-btn-cancel"
              >
                Close
              </button>
              {activeModalRecord.status === 'ongoing' && (
                <button
                  type="button"
                  onClick={() => {
                    completeMaintenanceWork(activeModalRecord.id);
                    setSelectedRecord(null);
                  }}
                  className="sporteo-btn-add"
                >
                  Mark as Completed
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
