import { useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Upload } from 'lucide-react';
import { useM2State } from '../context/useM2State';

export function VerificationCenterPage() {
  const { profile, verifyEmailOtp, submitNicDocuments } = useM2State();

  const [email, setEmail] = useState(profile.email);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [nicNumber, setNicNumber] = useState(profile.nicNumber);
  const [frontFile, setFrontFile] = useState<string | null>(null);
  const [backFile, setBackFile] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const frontInputRef = useRef<HTMLInputElement | null>(null);
  const backInputRef = useRef<HTMLInputElement | null>(null);

  const completedCount =
    (profile.tpVerified ? 1 : 0) +
    (profile.emailVerified ? 1 : 0) +
    (profile.nicSubmitted ? 1 : 0);
  const percent = Math.round((completedCount / 3) * 100);

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (clean && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleVerifyOtp = () => {
    const res = verifyEmailOtp(email, otpDigits.join(''));
    setFeedback(res);
  };

  const handleSubmitNic = () => {
    const res = submitNicDocuments(
      nicNumber,
      Boolean(frontFile),
      Boolean(backFile),
    );
    setFeedback(res);
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-[13px] ${
            feedback.ok
              ? 'border-[#10b981]/60 bg-[#10b981]/10 text-[#10b981]'
              : 'border-[#f59e0b]/60 bg-[#f59e0b]/10 text-[#f59e0b]'
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          )}
          {feedback.message}
        </div>
      )}

      {/* Progress Card */}
      <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        <h2 className="text-[17px] font-bold text-[#f3f7ff]">
          Verification Progress &nbsp;—&nbsp; {percent}% Completed
        </h2>
        <p className="mt-1 text-[12px] text-[#96a4bb]">
          {completedCount} of 3 verifications complete. Finish Email and NIC /
          registration document review.
        </p>

        {/* Progress Bar */}
        <div className="mt-5 h-3.5 w-full overflow-hidden rounded-full bg-[#172234]">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              percent === 100 ? 'bg-[#10b981]' : 'bg-[#f59e0b]'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* 3 Status Pills */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-[8px] border border-[#10b981] bg-[#172234] px-3 py-2.5 text-[11px] font-bold text-[#10b981]">
            TP Number &nbsp;•&nbsp; VERIFIED
          </div>
          <div
            className={`rounded-[8px] border bg-[#172234] px-3 py-2.5 text-[11px] font-bold ${
              profile.emailVerified
                ? 'border-[#10b981] text-[#10b981]'
                : 'border-[#f59e0b] text-[#f59e0b]'
            }`}
          >
            Email &nbsp;•&nbsp;{' '}
            {profile.emailVerified ? 'VERIFIED' : 'INCOMPLETE'}
          </div>
          <div
            className={`rounded-[8px] border bg-[#172234] px-3 py-2.5 text-[11px] font-bold ${
              profile.nicSubmitted
                ? 'border-[#10b981] text-[#10b981]'
                : 'border-[#f59e0b] text-[#f59e0b]'
            }`}
          >
            NIC / Registration ID &nbsp;•&nbsp;{' '}
            {profile.nicSubmitted ? 'SUBMITTED' : 'NOT SUBMITTED'}
          </div>
        </div>
      </section>

      {/* Bottom Two Cards */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Email Address Verification */}
        <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
          <h3 className="text-[16px] font-bold text-[#f3f7ff]">
            Email Address Verification
          </h3>
          <p className="mt-1 text-[12px] text-[#96a4bb]">
            Enter your email address and send an OTP.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@gmail.com"
              className="h-[42px] flex-1 rounded-[10px] border border-[#263246] bg-[#172234] px-3.5 text-[13px] text-[#f3f7ff] placeholder:text-[#96a4bb]/60 focus:border-[#10b981] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                setOtpSent(true);
                setFeedback({
                  ok: true,
                  message: `4-digit OTP sent to ${email} (enter any 4 digits to verify in sandbox).`,
                });
              }}
              className="h-[42px] rounded-[10px] bg-[#090d16] px-4 text-[12px] font-semibold text-[#f3f7ff] border border-[#263246] hover:border-[#10b981]"
            >
              {otpSent ? 'Resend OTP' : 'Send OTP'}
            </button>
          </div>

          <p className="mt-5 text-[12px] text-[#96a4bb]">Verification Code</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-3">
            <div className="flex gap-2">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="h-[42px] w-[40px] rounded-[8px] border border-[#263246] bg-[#172234] text-center text-[16px] font-bold text-[#f3f7ff] focus:border-[#10b981] focus:outline-none"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleVerifyOtp}
              className="h-[42px] rounded-[8px] bg-[#10b981] px-4 text-[12px] font-bold text-[#090d16] hover:brightness-110"
            >
              Click to Verify
            </button>
          </div>
        </div>

        {/* Identity Document Verification */}
        <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
          <h3 className="text-[16px] font-bold text-[#f3f7ff]">
            Identity Document Verification
          </h3>
          <p className="mt-1 text-[12px] text-[#96a4bb]">
            Upload NIC front/back or organization registration ID for review.
          </p>

          <input
            type="text"
            value={nicNumber}
            onChange={(e) => setNicNumber(e.target.value)}
            placeholder="Optional Sri Lankan NIC (e.g. 199412345678 or 941234567V)"
            className="mt-4 h-[38px] w-full rounded-[8px] border border-[#263246] bg-[#172234] px-3 text-[12px] text-[#f3f7ff] placeholder:text-[#96a4bb]/60 focus:border-[#10b981] focus:outline-none"
          />

          <div className="mt-4 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => frontInputRef.current?.click()}
              className="flex h-[112px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[#263246] bg-[#172234] p-3 text-center text-[12px] text-[#96a4bb] transition hover:border-[#10b981]"
            >
              <Upload className="mb-1.5 h-4 w-4 text-[#10b981]" />
              {frontFile ? (
                <span className="truncate max-w-full font-medium text-[#10b981]">
                  {frontFile}
                </span>
              ) : (
                <span>Drag &amp; drop front side of NIC</span>
              )}
            </button>
            <input
              ref={frontInputRef}
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={(e) =>
                setFrontFile(e.target.files?.[0]?.name ?? 'nic-front.png')
              }
            />

            <button
              type="button"
              onClick={() => backInputRef.current?.click()}
              className="flex h-[112px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[#263246] bg-[#172234] p-3 text-center text-[12px] text-[#96a4bb] transition hover:border-[#10b981]"
            >
              <Upload className="mb-1.5 h-4 w-4 text-[#10b981]" />
              {backFile ? (
                <span className="truncate max-w-full font-medium text-[#10b981]">
                  {backFile}
                </span>
              ) : (
                <span>Drag &amp; drop back side of NIC</span>
              )}
            </button>
            <input
              ref={backInputRef}
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={(e) =>
                setBackFile(e.target.files?.[0]?.name ?? 'nic-back.png')
              }
            />
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleSubmitNic}
              className="rounded-[8px] bg-[#10b981] px-5 py-2 text-[12px] font-bold text-[#090d16] hover:brightness-110"
            >
              Submit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
