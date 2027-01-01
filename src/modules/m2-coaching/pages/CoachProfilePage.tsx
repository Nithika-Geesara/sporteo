import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquareText, Plus, User, Users, Video } from 'lucide-react';

import nimalProfile from '../assets/nimal-profile.png';
import verifiedCheck from '../assets/verified-check.png';
import { useM2 } from '../context/useM2';
import type { SessionKind } from '../types/coaching';

const SESSION_TYPES: Array<{ kind: SessionKind; label: string; icon: typeof User }> = [
  { kind: 'Individual', label: 'Individual', icon: User },
  { kind: 'Group', label: 'Group', icon: Users },
  { kind: 'Online', label: 'Online', icon: Video },
];

export function CoachProfilePage() {
  const {
    state,
    verificationPercent,
    updateSessionType,
    updateDuration,
    addDuration,
    addSpecialization,
    addQualification,
    addProfileTimeSlot,
  } = useM2();

  const { profile } = state;
  const isVerified = verificationPercent === 100;

  const [newSpec, setNewSpec] = useState('');
  const [showSpecInput, setShowSpecInput] = useState(false);

  const [newQual, setNewQual] = useState('');
  const [showQualInput, setShowQualInput] = useState(false);

  const [newDuration, setNewDuration] = useState('');
  const [showDurationInput, setShowDurationInput] = useState(false);

  const [newSlot, setNewSlot] = useState('');
  const [showSlotInput, setShowSlotInput] = useState(false);

  return (
    <div className="relative">
      <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-6 sm:p-9">
        {/* Header */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <img
            src={nimalProfile}
            alt={profile.name}
            className="h-[113px] w-[113px] shrink-0 rounded-full object-cover"
          />

          <div className="flex flex-col items-start gap-2.5">
            <div className="flex items-center gap-2.5">
              <h2 className="text-[28px] font-bold leading-tight text-[#f8fafc]">
                {profile.name}
              </h2>
              <img
                src={verifiedCheck}
                alt="Verification badge"
                className="h-[16px] w-[16px] object-contain"
              />
            </div>

            <Link
              to="/coaching/verification"
              className={`inline-flex items-center rounded-[5px] border px-2.5 py-0.5 text-[10px] font-semibold transition-colors ${
                isVerified
                  ? 'border-[#10b981] bg-[#172234] text-[#10b981]'
                  : 'border-[#f59e0b] bg-[#172234] text-[#f59e0b] hover:bg-[#f59e0b]/10'
              }`}
            >
              {isVerified ? 'Verified Coach' : 'Pending Verification'}
            </Link>

            <span className="inline-flex h-[18px] items-center rounded-[4px] bg-[#10b981] px-2 text-[11px] font-bold text-[#090d16]">
              {profile.rating.toFixed(1)}/5
            </span>
          </div>
        </div>

        {/* About */}
        <div className="mt-8">
          <h3 className="text-[14px] font-bold uppercase text-[#10b981]">About Coach</h3>
          <p className="mt-3 text-[15px] leading-[26px] text-[#96a4bb]">{profile.bio}</p>
        </div>

        {/* Specialization */}
        <div className="mt-8">
          <h3 className="text-[14px] font-bold uppercase text-[#10b981]">Specialization</h3>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {profile.specializations.map((spec) => (
              <span
                key={spec}
                className="rounded-full bg-[#172234] px-4 py-2 text-[14px] font-medium text-[#f8fafc]"
              >
                {spec}
              </span>
            ))}

            {showSpecInput ? (
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={newSpec}
                  onChange={(e) => setNewSpec(e.target.value)}
                  placeholder="Add skill..."
                  className="h-[34px] w-[140px] rounded-full border border-[#10b981] bg-[#090d16] px-3 text-[12px] text-white outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    addSpecialization(newSpec);
                    setNewSpec('');
                    setShowSpecInput(false);
                  }}
                  className="rounded-full bg-[#10b981] px-3 py-1.5 text-[11px] font-semibold text-[#090d16]"
                >
                  Add
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowSpecInput(true)}
                aria-label="Add specialization"
                className="flex h-[34px] w-[38px] items-center justify-center rounded-full bg-[#172234] text-[#f8fafc] transition-colors hover:bg-[#1f2e46] hover:text-[#10b981]"
              >
                <Plus size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Qualification */}
        <div className="mt-8">
          <h3 className="text-[14px] font-bold uppercase text-[#10b981]">Qualification</h3>
          <div className="mt-4 flex flex-wrap items-stretch gap-3">
            {profile.qualifications.map((q) => (
              <div
                key={q}
                className="max-w-[260px] whitespace-pre-line rounded-[8px] bg-[#172234] px-4 py-3 text-[13px] font-medium leading-snug text-[#f8fafc]"
              >
                {q}
              </div>
            ))}

            {showQualInput ? (
              <div className="flex flex-col gap-2 rounded-[8px] border border-[#10b981] bg-[#090d16] p-2.5">
                <input
                  type="text"
                  value={newQual}
                  onChange={(e) => setNewQual(e.target.value)}
                  placeholder="Certification..."
                  className="h-[32px] w-[200px] rounded bg-[#172234] px-2.5 text-[12px] text-white outline-none"
                />
                <div className="flex justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowQualInput(false)}
                    className="rounded bg-[#263246] px-2.5 py-1 text-[11px] text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      addQualification(newQual);
                      setNewQual('');
                      setShowQualInput(false);
                    }}
                    className="rounded bg-[#10b981] px-2.5 py-1 text-[11px] font-semibold text-[#090d16]"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowQualInput(true)}
                aria-label="Add qualification"
                className="flex min-h-[70px] w-[42px] items-center justify-center rounded-[8px] bg-[#172234] text-[#f8fafc] transition-colors hover:bg-[#1f2e46] hover:text-[#10b981]"
              >
                <Plus size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Coach Sessions Type */}
        <div className="mt-10">
          <h3 className="text-[14px] font-bold uppercase text-[#10b981]">Coach Sessions Type</h3>

          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Session Type */}
            <div className="lg:col-span-6">
              <p className="mb-2.5 text-[13px] font-semibold text-[#96a4bb]">Session type</p>
              <div className="grid grid-cols-3 gap-2.5">
                {SESSION_TYPES.map((item) => {
                  const Icon = item.icon;
                  const active = profile.selectedSessionType === item.kind;
                  return (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => updateSessionType(item.kind)}
                      className={`flex h-[38px] items-center justify-center gap-2 rounded-[8px] border text-[13px] font-medium transition-colors ${
                        active
                          ? 'border-[#10b981] bg-[#10b981] text-[#f3f7ff]'
                          : 'border-[#263246] bg-[#172234] text-[#cbd5e1] hover:border-[#10b981]'
                      }`}
                    >
                      <Icon size={15} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Duration */}
            <div className="lg:col-span-6">
              <p className="mb-2.5 text-[13px] font-semibold text-[#96a4bb]">Select Duration</p>
              <div className="flex flex-wrap items-center gap-2">
                {profile.durations.map((dur) => {
                  const active = profile.selectedDuration === dur;
                  return (
                    <button
                      key={dur}
                      type="button"
                      onClick={() => updateDuration(dur)}
                      className={`h-[38px] min-w-[82px] rounded-[8px] border px-3 text-[12px] font-medium transition-colors ${
                        active
                          ? 'border-[#10b981] bg-[#10b981] text-[#090d16] font-semibold'
                          : 'border-[#263246] bg-[#172234] text-[#cbd5e1] hover:border-[#10b981]'
                      }`}
                    >
                      {dur}
                    </button>
                  );
                })}

                {showDurationInput ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={newDuration}
                      onChange={(e) => setNewDuration(e.target.value)}
                      placeholder="2h"
                      className="h-[38px] w-[72px] rounded-[8px] border border-[#10b981] bg-[#090d16] px-2 text-center text-[12px] text-white outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        addDuration(newDuration);
                        setNewDuration('');
                        setShowDurationInput(false);
                      }}
                      className="h-[38px] rounded-[8px] bg-[#10b981] px-2.5 text-[11px] font-semibold text-[#090d16]"
                    >
                      Add
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowDurationInput(true)}
                    aria-label="Add duration"
                    className="flex h-[38px] min-w-[68px] items-center justify-center rounded-[8px] border border-[#263246] bg-[#172234] text-[#cbd5e1] hover:border-[#10b981] hover:text-[#10b981]"
                  >
                    <Plus size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Available Time Slots */}
          <div className="mt-6 max-w-[540px] rounded-[12px] border border-[#263246] bg-[#131b2b] p-4">
            <p className="mb-3 text-[12px] font-medium text-[#96a4bb]">Available Time Slots</p>
            <div className="flex flex-wrap items-center gap-2.5">
              {profile.availableTimeSlots.map((slot) => (
                <span
                  key={slot}
                  className="inline-flex h-[38px] min-w-[82px] items-center justify-center rounded-[8px] border border-[#263246] bg-[#172234] px-3 text-[12px] font-medium text-[#f3f7ff]"
                >
                  {slot}
                </span>
              ))}

              {showSlotInput ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={newSlot}
                    onChange={(e) => setNewSlot(e.target.value)}
                    placeholder="16.00"
                    className="h-[38px] w-[76px] rounded-[8px] border border-[#10b981] bg-[#090d16] px-2 text-center text-[12px] text-white outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addProfileTimeSlot(newSlot);
                      setNewSlot('');
                      setShowSlotInput(false);
                    }}
                    className="h-[38px] rounded-[8px] bg-[#10b981] px-2.5 text-[11px] font-semibold text-[#090d16]"
                  >
                    Add
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSlotInput(true)}
                  aria-label="Add available time slot"
                  className="flex h-[38px] min-w-[82px] items-center justify-center rounded-[8px] border border-[#263246] bg-[#172234] text-[#cbd5e1] hover:border-[#10b981] hover:text-[#10b981]"
                >
                  <Plus size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Floating chat button (matches Figma 1:928) */}
      <Link
        to="/discover"
        title="Open AI Sports Assistant (Module 4)"
        aria-label="Open AI Sports Assistant"
        className="fixed bottom-6 right-6 z-30 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#10b981] text-[#090d16] shadow-lg shadow-[#10b981]/25 transition-transform hover:scale-105"
      >
        <MessageSquareText size={24} strokeWidth={2.2} />
      </Link>
    </div>
  );
}
