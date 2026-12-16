'use client';

import React, { useState } from 'react';
import type { ApprovalRequest } from '../../types/venue-dashboard';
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
      <section
        aria-label="Venue Approval Section"
        className="rounded-2xl border border-[#1E293B] bg-[#121A2B] p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[17px] font-semibold tracking-tight text-white">
            Venue Approval Section
          </h2>
          {pendingApprovals.length > 0 && (
            <span className="text-xs text-slate-400">
              {pendingApprovals.length} pending
            </span>
          )}
        </div>

        {visibleApprovals.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#243044] bg-[#151F31] py-10 text-center">
            <p className="text-sm font-medium text-slate-300">
              No pending venue booking approvals
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Reviewed requests can be inspected via View All.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {visibleApprovals.map((request) => {
              const isSelected = request.id === selectedId;

              return (
                <article
                  key={request.id}
                  onClick={() => onSelect(request.id)}
                  className={`cursor-pointer rounded-xl bg-[#172133] p-4 transition-all ${
                    isSelected
                      ? 'border-2 border-[#0EA5E9] shadow-[0_0_0_1px_rgba(14,165,233,0.25)]'
                      : 'border border-[#233046] hover:border-[#334155]'
                  }`}
                >
                  {/* Requester header */}
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-indigo-200 text-[10px] font-bold text-[#0F172A]">
                      {request.initials}
                    </div>
                    <span className="truncate text-xs font-medium text-slate-100">
                      {request.requesterName}
                    </span>
                  </div>

                  {/* Request metadata */}
                  <div className="mt-3.5 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-xs text-slate-300">
                      <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span className="truncate">{request.venueName}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs text-slate-300">
                      <CalendarIcon className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span>{request.dateLabel}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs text-slate-300">
                      <ClockIcon className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span>{request.timeRange}</span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-4 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onApprove(request.id);
                      }}
                      className="rounded-md bg-[#16A34A] px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#15803D]"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onReject(request.id);
                      }}
                      className="rounded-md bg-[#DC2626] px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#B91C1C]"
                    >
                      Reject
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/50 bg-[#0F2422] px-4 py-1.5 text-xs font-medium text-[#34D399] transition hover:bg-[#13312E]"
          >
            <span>View All</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* View All Approvals Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-approvals-title"
        >
          <div className="w-full max-w-3xl rounded-2xl border border-[#243044] bg-[#121A2B] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
              <div>
                <h3 id="all-approvals-title" className="text-base font-semibold text-white">
                  All Venue Approval Requests
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">
                  Review pending and processed booking requests
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-[#1E293B] hover:text-white"
                aria-label="Close modal"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 max-h-[60vh] space-y-3 overflow-y-auto pr-1">
              {approvals.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#233046] bg-[#172133] p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">
                        {item.requesterName}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                          item.status === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : item.status === 'rejected'
                              ? 'bg-red-500/15 text-red-400'
                              : 'bg-sky-500/15 text-sky-400'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">
                      {item.venueName} • {item.dateLabel} • {item.timeRange}
                    </p>
                  </div>

                  {item.status === 'pending' && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onApprove(item.id)}
                        className="rounded-md bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D]"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => onReject(item.id)}
                        className="rounded-md bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C]"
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
