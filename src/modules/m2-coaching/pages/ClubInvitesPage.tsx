import { CheckCircle2, Plus, XCircle } from 'lucide-react';
import { useM2State } from '../context/useM2State';

export function ClubInvitesPage() {
  const { invites, respondToInvite, globalSearchQuery } = useM2State();
  const query = globalSearchQuery.trim().toLowerCase();

  const visibleInvites = invites.filter(
    (inv) =>
      !query ||
      inv.clubName.toLowerCase().includes(query) ||
      inv.roleLine.toLowerCase().includes(query),
  );

  return (
    <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#10b981]" />
          <h2 className="text-[20px] font-semibold text-[#f3f7ff]">
            Invite Requests
          </h2>
        </div>

        <span
          className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#10b981] text-[#090d16]"
          title="Club invitations synced from Module 1"
        >
          <Plus className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {visibleInvites.map((invite) => (
          <div
            key={invite.id}
            className="rounded-[12px] border border-[#263246] bg-[#172234] p-5"
          >
            <div className="flex items-start gap-3">
              <img
                src={invite.clubLogo}
                alt={invite.clubName}
                className="h-7 w-7 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-[16px] font-semibold text-[#f3f7ff]">
                  {invite.clubName}
                </h3>
                <p className="text-[12px] text-[#96a4bb]">{invite.roleLine}</p>
              </div>
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-[#f3f7ff]/90">
              {invite.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[12px] text-[#96a4bb]">
                Expires in {invite.expiresInDays}{' '}
                {invite.expiresInDays === 1 ? 'days' : 'days'}
              </span>

              {invite.status === 'PENDING' ? (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => respondToInvite(invite.id, 'DECLINED')}
                    className="rounded-[8px] border border-[#263246] bg-[#263246] px-4 py-1.5 text-[12px] font-semibold text-[#f3f7ff] transition hover:bg-[#33435e]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => respondToInvite(invite.id, 'ACCEPTED')}
                    className="rounded-[8px] bg-[#10b981] px-4 py-1.5 text-[12px] font-semibold text-[#090d16] transition hover:brightness-110"
                  >
                    Accept
                  </button>
                </div>
              ) : (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1 text-[12px] font-bold ${
                    invite.status === 'ACCEPTED'
                      ? 'border border-[#10b981]/60 bg-[#10b981]/15 text-[#10b981]'
                      : 'border border-[#263246] bg-[#111827] text-[#96a4bb]'
                  }`}
                >
                  {invite.status === 'ACCEPTED' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5" />
                  )}
                  {invite.status === 'ACCEPTED' ? 'Accepted' : 'Declined'}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
