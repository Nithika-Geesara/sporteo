import { useState } from 'react';
import type { ApprovalRequest } from '../types/venue-dashboard';
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  CloseIcon,
  MapPinIcon,
} from './icons';

interface VenueApprovalSectionProps {
  approvals: ApprovalRequest[];
  selectedId: string;
  onSelect: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export function VenueApprovalSection({
  approvals,
  selectedId,
  onSelect,
  onApprove,
  onReject,
}: VenueApprovalSectionProps) {
  const [showAllModal, setShowAllModal] = useState(false);

  const pendingApprovals = approvals.filter((item) => item.status === 'pending');
  const visibleApprovals = pendingApprovals.slice(0, 4);

  return (
    <>
      <section aria-label="Venue Approval Section" className="sporteo-panel">
        <div className="sporteo-panel-header">
          <h2 className="sporteo-panel-title">Venue Approval Section</h2>
          {pendingApprovals.length > 0 && (
            <span className="sporteo-panel-count">{pendingApprovals.length} pending</span>
          )}
        </div>

        {visibleApprovals.length === 0 ? (
          <div className="sporteo-empty-box">
            <p className="sporteo-empty-title">No pending venue booking approvals</p>
            <p className="sporteo-empty-sub">
              Reviewed requests can be inspected via View All.
            </p>
          </div>
        ) : (
          <div className="sporteo-approval-grid">
            {visibleApprovals.map((request) => {
              const isSelected = request.id === selectedId;

              return (
                <article
                  key={request.id}
                  onClick={() => onSelect(request.id)}
                  className={`sporteo-approval-card ${
                    isSelected ? 'sporteo-approval-card--selected' : ''
                  }`}
                >
                  <div className="sporteo-requester">
                    <div className="sporteo-avatar">{request.initials}</div>
                    <span className="sporteo-requester-name">
                      {request.requesterName}
                    </span>
                  </div>

                  <div className="sporteo-meta-list">
                    <div className="sporteo-meta-row">
                      <MapPinIcon className="sporteo-meta-icon" />
                      <span className="sporteo-meta-text">{request.venueName}</span>
                    </div>

                    <div className="sporteo-meta-row">
                      <CalendarIcon className="sporteo-meta-icon" />
                      <span>{request.dateLabel}</span>
                    </div>

                    <div className="sporteo-meta-row">
                      <ClockIcon className="sporteo-meta-icon" />
                      <span>{request.timeRange}</span>
                    </div>
                  </div>

                  <div className="sporteo-card-actions">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onApprove(request.id);
                      }}
                      className="sporteo-btn-approve"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onReject(request.id);
                      }}
                      className="sporteo-btn-reject"
                    >
                      Reject
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="sporteo-panel-footer">
          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="sporteo-btn-viewall"
          >
            <span>View All</span>
            <ArrowRightIcon className="sporteo-icon-sm" />
          </button>
        </div>
      </section>

      {showAllModal && (
        <div
          className="sporteo-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-approvals-title"
          onClick={() => setShowAllModal(false)}
        >
          <div className="sporteo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sporteo-modal-header">
              <div>
                <h3 id="all-approvals-title" className="sporteo-modal-title">
                  All Venue Approval Requests
                </h3>
                <p className="sporteo-modal-sub">
                  Review pending and processed booking requests
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="sporteo-close-btn sporteo-close-btn--always"
                aria-label="Close modal"
              >
                <CloseIcon className="sporteo-icon-md" />
              </button>
            </div>

            <div className="sporteo-modal-list">
              {approvals.map((item) => (
                <div key={item.id} className="sporteo-modal-row">
                  <div>
                    <div className="sporteo-modal-row-head">
                      <span className="sporteo-modal-row-name">
                        {item.requesterName}
                      </span>
                      <span className={`sporteo-badge sporteo-badge--${item.status}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="sporteo-modal-sub">
                      {item.venueName} • {item.dateLabel} • {item.timeRange}
                    </p>
                  </div>

                  {item.status === 'pending' && (
                    <div className="sporteo-modal-row-actions">
                      <button
                        type="button"
                        onClick={() => onApprove(item.id)}
                        className="sporteo-btn-approve"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => onReject(item.id)}
                        className="sporteo-btn-reject"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
