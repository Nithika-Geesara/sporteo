import { useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  Plus,
  Star,
  X,
} from 'lucide-react';
import { useM2State } from '../context/useM2State';

export function AttendanceReviewsPage() {
  const {
    attended,
    reviews,
    markAttendance,
    submitVerifiedReview,
    globalSearchQuery,
  } = useM2State();

  const [monthLabel, setMonthLabel] = useState('October 2026');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [playerName, setPlayerName] = useState('Sanath Perera');
  const [rating, setRating] = useState('5');
  const [sessionLabel, setSessionLabel] = useState('Tennis Coaching • 1h');
  const [comment, setComment] = useState('');

  const query = globalSearchQuery.trim().toLowerCase();
  const filteredAttended = attended.filter(
    (a) =>
      !query ||
      a.playerOrGroup.toLowerCase().includes(query) ||
      a.summary.toLowerCase().includes(query),
  );
  const filteredReviews = reviews.filter(
    (r) =>
      !query ||
      r.playerName.toLowerCase().includes(query) ||
      r.comment.toLowerCase().includes(query),
  );

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    submitVerifiedReview({
      playerName,
      rating: Number(rating) || 5,
      comment,
      sessionLabel,
    });
    setComment('');
    setShowReviewModal(false);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[20px] font-semibold text-[#f3f7ff]">
              Coach Calendar
            </h2>
            <p className="mt-1 text-[12px] text-[#96a4bb]">
              Manage your sessions and player feedback
            </p>
          </div>

          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#96a4bb]" />
            <select
              value={monthLabel}
              onChange={(e) => setMonthLabel(e.target.value)}
              aria-label="Filter month"
              className="appearance-none rounded-[8px] border border-[#263246] bg-[#172234] py-2 pl-9 pr-9 text-[13px] font-medium text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
            >
              <option value="October 2026">October 2026</option>
              <option value="November 2026">November 2026</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#96a4bb]" />
          </div>
        </div>

        {/* Two Columns */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Attended Sessions */}
          <div className="space-y-3 lg:col-span-7">
            <h3 className="text-[15px] font-semibold text-[#f3f7ff]">
              Attended Sessions
            </h3>

            {filteredAttended.map((item) => {
              const isCompleted = item.status === 'Completed';
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#263246] bg-[#172234] px-4 py-3.5"
                >
                  <div className="flex items-center gap-4">
                    <div className="min-w-[54px]">
                      <p className="text-[11px] text-[#96a4bb]">
                        {item.dateLabel}
                      </p>
                      <p className="text-[14px] font-bold text-[#f3f7ff]">
                        {item.time}
                      </p>
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-[#f3f7ff]">
                        {item.playerOrGroup}
                      </p>
                      <p className="text-[12px] text-[#96a4bb]">
                        {item.summary}
                        {item.attendance !== 'Unmarked'
                          ? ` · Marked ${item.attendance}`
                          : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {!isCompleted ? (
                      <>
                        <button
                          type="button"
                          onClick={() => markAttendance(item.id, 'Present')}
                          title="Mark Present"
                          className="inline-flex items-center gap-1 rounded-[6px] bg-[#10b981] px-2.5 py-1 text-[11px] font-bold text-[#090d16] hover:brightness-110"
                        >
                          <Check className="h-3 w-3" />
                          Present
                        </button>
                        <button
                          type="button"
                          onClick={() => markAttendance(item.id, 'Absent')}
                          title="Mark Absent"
                          className="inline-flex items-center gap-1 rounded-[6px] border border-[#f59e0b] bg-[#f59e0b]/15 px-2.5 py-1 text-[11px] font-bold text-[#f59e0b]"
                        >
                          <X className="h-3 w-3" />
                          Absent
                        </button>
                      </>
                    ) : (
                      <span
                        className={`rounded-[6px] px-3 py-1 text-[11px] font-bold ${
                          item.attendance === 'Absent'
                            ? 'bg-[#f59e0b] text-[#090d16]'
                            : 'bg-[#10b981] text-[#090d16]'
                        }`}
                      >
                        {item.attendance === 'Absent' ? 'Absent' : 'Completed'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Received Reviews */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-[#f3f7ff]">
                Received Reviews
              </h3>
              <button
                type="button"
                onClick={() => setShowReviewModal(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#263246] bg-[#172234] px-2.5 py-1 text-[11px] font-semibold text-[#10b981] hover:border-[#10b981]"
              >
                <Plus className="h-3 w-3" />
                Verified Review
              </button>
            </div>

            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-[12px] border border-[#263246] bg-[#172234] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14px] font-semibold text-[#f3f7ff]">
                    {review.playerName}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#f3f7ff]">
                    <Star className="h-3.5 w-3.5 fill-[#f59e0b] text-[#f59e0b]" />
                    {review.rating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-[#96a4bb]">
                  {review.comment}
                </p>
                {review.verifiedBooking && (
                  <p className="mt-2 text-[10px] font-semibold text-[#10b981]">
                    Verified Completed Session · {review.sessionLabel}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Verified Player Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={handleAddReview}
            className="w-full max-w-md rounded-2xl border border-[#263246] bg-[#111827] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">
                Submit Verified Player Review
              </h3>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="text-[#96a4bb] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Verified player name"
                required
                className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={sessionLabel}
                  onChange={(e) => setSessionLabel(e.target.value)}
                  placeholder="Completed session"
                  className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                />
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
                >
                  <option value="5">5.0 Stars</option>
                  <option value="4.8">4.8 Stars</option>
                  <option value="4.5">4.5 Stars</option>
                  <option value="4">4.0 Stars</option>
                </select>
              </div>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write feedback for completed session..."
                required
                className="w-full rounded-lg border border-[#263246] bg-[#172234] px-3 py-2 text-[13px] text-[#f3f7ff]"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="rounded-lg border border-[#263246] bg-[#172234] px-4 py-2 text-[13px] text-[#f3f7ff]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16]"
              >
                Publish Review
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
