import { useState } from 'react';
import { Pencil, Plus, User, Users, Video, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useM2State } from '../context/useM2State';
import type { SessionType } from '../types';

export function CoachProfilePage() {
  const navigate = useNavigate();
  const {
    profile,
    updateProfile,
    addSpecialization,
    addQualification,
    toggleSessionType,
    addDuration,
    addProfileTimeSlot,
  } = useM2State();

  const [editingBio, setEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState(profile.bio);
  const [feeDraft, setFeeDraft] = useState(String(profile.hourlyRateLkr));
  const [activeModal, setActiveModal] = useState<
    null | 'spec' | 'qual' | 'duration' | 'slot'
  >(null);
  const [modalValue, setModalValue] = useState('');

  const handleSaveBio = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      bio: bioDraft.trim() || profile.bio,
      hourlyRateLkr: Number(feeDraft) || profile.hourlyRateLkr,
    });
    setEditingBio(false);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalValue.trim()) return;
    if (activeModal === 'spec') addSpecialization(modalValue);
    if (activeModal === 'qual') addQualification(modalValue);
    if (activeModal === 'duration') addDuration(modalValue);
    if (activeModal === 'slot') addProfileTimeSlot(modalValue);
    setModalValue('');
    setActiveModal(null);
  };

  const sessionTypes: SessionType[] = ['Individual', 'Group', 'Online'];

  return (
    <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6 sm:p-9">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-6">
          <img
            src="/assets/m2/nimal-profile.png"
            alt={profile.displayName}
            className="h-[113px] w-[113px] rounded-full object-cover"
          />

          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <h2 className="text-[28px] font-bold text-[#f8fafc]">
                {profile.displayName}
              </h2>
              <img
                src="/assets/m2/verified-check.png"
                alt="Verified badge"
                className="h-4 w-4 object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/dashboard/coach/verification')}
                className={`rounded-[5px] border px-2.5 py-0.5 text-[10px] font-semibold transition ${
                  profile.verificationStatus === 'VERIFIED'
                    ? 'border-[#10b981] bg-[#172234] text-[#10b981]'
                    : 'border-[#f59e0b] bg-[#172234] text-[#f59e0b] hover:bg-[#f59e0b]/15'
                }`}
              >
                {profile.verificationStatus === 'VERIFIED'
                  ? 'Verified Coach'
                  : 'Pending Verification'}
              </button>

              <span className="rounded-[4px] bg-[#10b981] px-2 py-0.5 text-[12px] font-bold text-[#090d16]">
                {profile.rating.toFixed(1)}/5
              </span>

              <span className="rounded-[4px] border border-[#263246] bg-[#172234] px-2 py-0.5 text-[11px] font-semibold text-[#f3f7ff]">
                Base Fee: {profile.hourlyRateLkr} LKR/hr
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setBioDraft(profile.bio);
            setFeeDraft(String(profile.hourlyRateLkr));
            setEditingBio((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#263246] bg-[#172234] px-3.5 py-2 text-[12px] font-semibold text-[#f3f7ff] hover:border-[#10b981]"
        >
          <Pencil className="h-3.5 w-3.5 text-[#10b981]" />
          Edit Bio &amp; Fee
        </button>
      </div>

      {/* About Coach */}
      <section className="mt-8">
        <h3 className="text-[14px] font-bold tracking-wide text-[#10b981] uppercase">
          About Coach
        </h3>

        {editingBio ? (
          <form onSubmit={handleSaveBio} className="mt-3 space-y-3">
            <textarea
              rows={3}
              value={bioDraft}
              onChange={(e) => setBioDraft(e.target.value)}
              className="w-full rounded-xl border border-[#263246] bg-[#172234] p-3 text-[14px] text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-3">
              <label className="text-[12px] text-[#96a4bb]">
                Hourly Rate (LKR):
                <input
                  type="number"
                  min="500"
                  step="100"
                  value={feeDraft}
                  onChange={(e) => setFeeDraft(e.target.value)}
                  className="ml-2 w-28 rounded-lg border border-[#263246] bg-[#172234] px-2.5 py-1 text-[13px] text-[#f3f7ff]"
                />
              </label>
              <button
                type="submit"
                className="rounded-lg bg-[#10b981] px-4 py-1.5 text-[12px] font-semibold text-[#090d16]"
              >
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <p className="mt-3 text-[15px] leading-[26px] text-[#96a4bb]">
            {profile.bio}
          </p>
        )}
      </section>

      {/* Specialization */}
      <section className="mt-8">
        <h3 className="text-[14px] font-bold tracking-wide text-[#10b981] uppercase">
          Specialization
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {profile.specializations.map((spec) => (
            <span
              key={spec}
              className="rounded-[20px] bg-[#172234] px-4 py-2 text-[14px] font-medium text-[#f8fafc]"
            >
              {spec}
            </span>
          ))}
          <button
            type="button"
            onClick={() => {
              setModalValue('');
              setActiveModal('spec');
            }}
            aria-label="Add specialization"
            className="flex h-9 w-11 items-center justify-center rounded-[20px] bg-[#172234] text-[14px] font-medium text-[#f8fafc] transition hover:bg-[#263246]"
          >
            +
          </button>
        </div>
      </section>

      {/* Qualification */}
      <section className="mt-8">
        <h3 className="text-[14px] font-bold tracking-wide text-[#10b981] uppercase">
          Qualification
        </h3>
        <div className="mt-3 flex flex-wrap items-stretch gap-3">
          {profile.qualifications.map((qual) => (
            <div
              key={qual}
              className="min-h-[70px] whitespace-pre-line rounded-[8px] bg-[#172234] px-4 py-3 text-[14px] font-medium leading-snug text-[#f8fafc]"
            >
              {qual}
            </div>
          ))}
          <button
            type="button"
            onClick={() => {
              setModalValue('');
              setActiveModal('qual');
            }}
            aria-label="Add qualification"
            className="flex min-h-[70px] w-12 items-center justify-center rounded-[8px] bg-[#172234] text-[16px] font-medium text-[#f8fafc] transition hover:bg-[#263246]"
          >
            +
          </button>
        </div>
      </section>

      {/* Coach Sessions Type */}
      <section className="mt-8">
        <h3 className="text-[14px] font-bold tracking-wide text-[#10b981] uppercase">
          Coach Sessions Type
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-[14px] font-semibold text-[#96a4bb]">
              Session type
            </p>
            <div className="flex flex-wrap gap-2">
              {sessionTypes.map((type) => {
                const active = profile.sessionTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleSessionType(type)}
                    className={`inline-flex h-[38px] items-center justify-center gap-2 rounded-[8px] border px-4 text-[13px] font-medium transition ${
                      active
                        ? 'border-[#10b981] bg-[#10b981] text-[#f3f7ff]'
                        : 'border-[#263246] bg-[#172234] text-[#96a4bb] hover:text-[#f3f7ff]'
                    }`}
                  >
                    {type === 'Individual' ? (
                      <User className="h-4 w-4" />
                    ) : type === 'Group' ? (
                      <Users className="h-4 w-4" />
                    ) : (
                      <Video className="h-4 w-4" />
                    )}
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[14px] font-semibold text-[#96a4bb]">
              Select Duration
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.durations.map((dur) => (
                <span
                  key={dur}
                  className={`inline-flex h-[38px] min-w-[78px] items-center justify-center rounded-[8px] border px-3 text-[14px] font-medium ${
                    dur === '1h'
                      ? 'border-[#10b981] bg-[#10b981] font-semibold text-[#f3f7ff]'
                      : 'border-[#263246] bg-[#172234] text-[#96a4bb]'
                  }`}
                >
                  {dur}
                </span>
              ))}
              <button
                type="button"
                onClick={() => {
                  setModalValue('');
                  setActiveModal('duration');
                }}
                className="inline-flex h-[38px] w-[72px] items-center justify-center rounded-[8px] border border-[#263246] bg-[#172234] text-[14px] font-medium text-[#96a4bb] hover:text-white"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Available Time Slots */}
        <div className="mt-5 max-w-[537px] rounded-[12px] border border-[#263246] bg-[#172234] p-4">
          <p className="text-[12px] font-semibold text-[#96a4bb]">
            Available Time Slots
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.availableTimeSlots.map((slot) => (
              <span
                key={slot}
                className="flex h-[44px] w-[93px] items-center justify-center rounded-[12px] border border-[#263246] bg-[#172234] text-[14px] font-medium text-[#96a4bb]"
              >
                {slot}
              </span>
            ))}
            <button
              type="button"
              onClick={() => {
                setModalValue('');
                setActiveModal('slot');
              }}
              aria-label="Add available time slot"
              className="flex h-[44px] w-[93px] items-center justify-center rounded-[12px] border border-[#263246] bg-[#172234] text-[14px] font-medium text-[#96a4bb] hover:border-[#10b981] hover:text-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Add Item Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleAddItem}
            className="w-full max-w-sm rounded-2xl border border-[#263246] bg-[#111827] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-[#f3f7ff]">
                {activeModal === 'spec'
                  ? 'Add Specialization'
                  : activeModal === 'qual'
                    ? 'Add Qualification'
                    : activeModal === 'duration'
                      ? 'Add Session Duration'
                      : 'Add Available Time Slot'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-[#96a4bb] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <input
              type="text"
              value={modalValue}
              onChange={(e) => setModalValue(e.target.value)}
              placeholder={
                activeModal === 'spec'
                  ? 'e.g. Fast Bowling'
                  : activeModal === 'qual'
                    ? 'e.g. SLC Level 3 Coach'
                    : activeModal === 'duration'
                      ? 'e.g. 2h'
                      : 'e.g. 16.30'
              }
              required
              className="mt-4 w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[14px] text-[#f3f7ff]"
            />

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[12px] text-[#f3f7ff]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#10b981] px-4 py-2 text-[12px] font-semibold text-[#090d16]"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
