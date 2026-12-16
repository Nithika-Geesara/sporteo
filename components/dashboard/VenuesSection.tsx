'use client';

import React, { useState } from 'react';
import type { VenueItem } from '../../types/venue-dashboard';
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
      <rect x="60" y="50" width="480" height="220" rx="8" fill="none" stroke="#34d399" stroke-opacity="0.45" stroke-width="3"/>
      <line x1="300" y1="50" x2="300" y2="270" stroke="#34d399" stroke-opacity="0.45" stroke-width="3"/>
      <circle cx="300" cy="160" r="36" fill="none" stroke="#34d399" stroke-opacity="0.45" stroke-width="3"/>
    </svg>`,
  );

export function VenuesSection({ venues, onAddVenue }: VenuesSectionProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [sport, setSport] = useState('Badminton');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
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
      <section
        aria-label="Venues"
        className="rounded-2xl border border-[#1E293B] bg-[#121A2B] p-6"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[17px] font-semibold tracking-tight text-white">Venues</h2>
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="rounded-md bg-[#10B981] px-5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#059669]"
          >
            Add
          </button>
        </div>

        {venues.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#243044] bg-[#151F31] py-10 text-center">
            <p className="text-sm font-medium text-slate-300">No matching venues found</p>
            <p className="mt-1 text-xs text-slate-500">
              Try adjusting your search query or add a new venue.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {venues.map((venue) => (
              <article
                key={venue.id}
                className="rounded-xl border border-[#233046] bg-[#161F30] p-3.5 transition-colors hover:border-[#334155]"
              >
                <div className="mb-3 h-28 w-full overflow-hidden rounded-lg bg-[#0B1220]">
                  <img
                    src={venue.imageUrl}
                    alt={venue.name}
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_FALLBACK_SVG;
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="truncate text-sm font-semibold text-white">{venue.name}</h3>

                <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
                  <MapPinIcon className="h-3 w-3 shrink-0 text-slate-400" />
                  <span className="truncate">{venue.location}</span>
                </div>

                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2B394F] bg-[#111827]/80 px-3 py-1 text-xs font-medium text-slate-200">
                    <SportUserIcon className="h-3.5 w-3.5 text-slate-300" />
                    <span>{venue.sport}</span>
                  </span>
                </div>

                <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                  <StarIcon className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span className="font-semibold text-white">
                    {venue.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-400">({venue.reviewCount} reviews)</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Add Venue Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-venue-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#243044] bg-[#121A2B] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
              <h3 id="add-venue-title" className="text-base font-semibold text-white">
                Add New Venue
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-[#1E293B] hover:text-white"
                aria-label="Close add venue modal"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Venue Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Futsal Arena B"
                  className="w-full rounded-lg border border-[#243044] bg-[#0B0F19] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Location
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Kandy, Sri Lanka"
                  className="w-full rounded-lg border border-[#243044] bg-[#0B0F19] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Sport Category
                </label>
                <select
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                  className="w-full rounded-lg border border-[#243044] bg-[#0B0F19] px-3 py-2 text-sm text-white focus:border-[#10B981] focus:outline-none"
                >
                  <option value="Badminton">Badminton</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Swimming">Swimming</option>
                  <option value="Futsal">Futsal</option>
                  <option value="Tennis">Tennis</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Cover Image URL (optional)
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-[#243044] bg-[#0B0F19] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#10B981] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-lg border border-[#243044] px-4 py-2 text-xs font-medium text-slate-300 hover:bg-[#1B2538]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-white hover:bg-[#059669]"
                >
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
