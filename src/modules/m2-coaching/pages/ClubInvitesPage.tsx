import { Plus } from 'lucide-react';

import { useM2 } from '../context/useM2';

export function ClubInvitesPage() {
  const { state, searchQuery, respondToInvite, addDemoInvite } = useM2();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleInvites = state.invites.filter((inv) => {
    if (!normalizedQuery) return true;
    return (
      inv.clubName.toLowerCase().includes(normalizedQuery) ||
      inv.roleSummary.toLowerCase().includes(normalizedQuery) ||
      inv.description.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#10b981]" />
          <h2 className="text-[22px] font-medium text-[#f3f7ff]">Invite Requests</h2>
        </div>

        <button
          type="button"
          onClick={addDemoInvite}
          title="Add demo recruitment invite"
          aria-label="Add demo recruitment invite"
          className="flex h-[28px] w-[28px] items-center justify-center rounded-[7px] bg-[#10b981] text-[#090d16] transition-opacity hover:opacity-90"
        >
          <Plus size={15} strokeWidth={2.5} />
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {visibleInvites.map((invite) => (
          <article
            key={invite.id}
            className="flex flex-col gap-3 rounded-[12px] border border-[#263246] bg-[#172234] px-5 py-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <img
                    src={invite.logo}
                    alt={`${invite.clubName} crest`}
                    className="h-[18px] w-[18px] rounded-full object-cover"
                  />
                  <h3 className="text-[17px] font-medium text-[#f3f7ff]">{invite.clubName}</h3>
                </div>
                <p className="mt-1 text-[11px] text-[#96a4bb]">{invite.roleSummary}</p>
              </div>

              {invite.status !== 'pending' && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                    invite.status === 'accepted'
                      ? 'bg-[#10b981]/15 text-[#10b981]'
                      : 'bg-[#ef4444]/15 text-[#f87171]'
                  }`}
                >
                  {invite.status}
                </span>
              )}
            </div>

            <p className="text-[15px] leading-snug text-[#96a4bb]">{invite.description}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-[13px] text-[#96a4bb]">
                Expires in {invite.expiresInDays} {invite.expiresInDays === 1 ? 'day' : 'days'}
              </p>

              {invite.status === 'pending' ? (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => respondToInvite(invite.id, 'declined')}
                    className="rounded-[8px] bg-[#263246] px-4 py-2 text-[13px] font-semibold text-[#f3f7ff] transition-colors hover:bg-[#33445f]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => respondToInvite(invite.id, 'accepted')}
                    className="rounded-[8px] bg-[#10b981] px-4 py-2 text-[13px] font-semibold text-[#090d16] transition-opacity hover:opacity-90"
                  >
                    Accept
                  </button>
                </div>
              ) : (
                <span className="text-[12px] text-[#96a4bb]">
                  {invite.status === 'accepted'
                    ? 'You accepted this club recruitment invite.'
                    : 'Invite declined.'}
                </span>
              )}
            </div>
          </article>
        ))}

        {visibleInvites.length === 0 && (
          <p className="rounded-[12px] border border-dashed border-[#263246] py-10 text-center text-[13px] text-[#96a4bb]">
            No matching recruitment invites found.
          </p>
        )}
      </div>
    </section>
  );
}
