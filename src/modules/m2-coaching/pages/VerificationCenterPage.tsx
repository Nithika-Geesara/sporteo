import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';

import { useM2 } from '../context/useM2';

export function VerificationCenterPage() {
  const {
    state,
    verificationPercent,
    sendEmailOtp,
    verifyEmailOtp,
    setNicDocument,
    submitNicDocuments,
    resetNicSubmission,
  } = useM2();

  const { verification } = state;

  const [emailInput, setEmailInput] = useState(verification.email || '');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpInfo, setOtpInfo] = useState<string | null>(null);
  const [nicError, setNicError] = useState<string | null>(null);

  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  const completedCount = [
    verification.phoneStatus === 'verified',
    verification.emailStatus === 'verified',
    verification.nicStatus === 'verified',
  ].filter(Boolean).length;

  const handleSendOtp = () => {
    if (!emailInput.trim() || !emailInput.includes('@')) {
      setOtpError('Enter a valid email address first.');
      return;
    }
    setOtpError(null);
    const code = sendEmailOtp(emailInput);
    setOtpInfo(`Demo OTP sent to ${emailInput.trim()}: ${code}`);
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (digit && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleVerifyEmail = () => {
    const code = otpDigits.join('');
    if (code.length < 4) {
      setOtpError('Enter the 4-digit verification code.');
      return;
    }
    const ok = verifyEmailOtp(code);
    if (!ok) {
      setOtpError(`Invalid OTP. Demo code is ${verification.demoOtp}.`);
      return;
    }
    setOtpError(null);
    setOtpInfo(null);
  };

  const handleFilePick = (side: 'front' | 'back', e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNicDocument(side, file.name);
      setNicError(null);
    }
  };

  const handleDrop = (side: 'front' | 'back', e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setNicDocument(side, file.name);
      setNicError(null);
    }
  };

  const handleSubmitNic = (simulateFail = false) => {
    if (!verification.nicFrontName || !verification.nicBackName) {
      setNicError('Please upload both front and back sides of your NIC.');
      return;
    }
    setNicError(null);
    submitNicDocuments(simulateFail);
  };

  const pillClass = (status: string) => {
    if (status === 'verified') {
      return 'border-[#10b981] text-[#10b981]';
    }
    if (status === 'unsuccessful') {
      return 'border-[#ef4444] text-[#ef4444]';
    }
    return 'border-[#f59e0b] text-[#f59e0b]';
  };

  const emailLabel =
    verification.emailStatus === 'verified' ? 'Email • VERIFIED' : 'Email • INCOMPLETE';

  const nicLabel =
    verification.nicStatus === 'verified'
      ? 'NIC / Registration ID • VERIFIED'
      : verification.nicStatus === 'unsuccessful'
        ? 'NIC / Registration ID • UNSUCCESSFUL'
        : 'NIC / Registration ID • NOT SUBMITTED';

  return (
    <div className="flex flex-col gap-6">
      {/* Progress Card */}
      <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        <h2 className="text-[17px] font-bold text-[#f3f7ff]">
          Verification Progress &mdash; {verificationPercent}% Completed
        </h2>
        <p className="mt-1.5 text-[12px] text-[#96a4bb]">
          {completedCount} of 3 verifications complete. Finish Email and NIC / registration document
          review.
        </p>

        {/* Progress Bar */}
        <div className="mt-6 h-[16px] w-full overflow-hidden rounded-full bg-[#1f2937]">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              verificationPercent === 100 ? 'bg-[#10b981]' : 'bg-[#f59e0b]'
            }`}
            style={{ width: `${Math.max(8, verificationPercent)}%` }}
          />
        </div>

        {/* 3 Status Pills */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div
            className={`flex h-[38px] items-center rounded-[8px] border bg-[#172234] px-3 text-[11px] font-bold ${pillClass(
              verification.phoneStatus,
            )}`}
          >
            TP Number &bull; VERIFIED
          </div>
          <div
            className={`flex h-[38px] items-center rounded-[8px] border bg-[#172234] px-3 text-[11px] font-bold ${pillClass(
              verification.emailStatus,
            )}`}
          >
            {emailLabel}
          </div>
          <div
            className={`flex h-[38px] items-center rounded-[8px] border bg-[#172234] px-3 text-[11px] font-bold ${pillClass(
              verification.nicStatus,
            )}`}
          >
            {nicLabel}
          </div>
        </div>
      </section>

      {/* Email & Identity Cards */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Email Verification Card */}
        <div
          className={`rounded-[16px] border border-[#263246] bg-[#111827] p-7 ${
            verification.emailStatus === 'verified'
              ? 'flex min-h-[151px] items-center justify-center'
              : ''
          }`}
        >
          {verification.emailStatus === 'verified' ? (
            <p className="text-center text-[19px] font-semibold text-[#10b981]">
              Email Address Verification
              <br />
              Successfully!
            </p>
          ) : (
            <div>
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">Email Address Verification</h3>
              <p className="mt-1.5 text-[12px] text-[#96a4bb]">
                Enter your email address and send an OTP.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="john@gmail.com"
                  className="h-[43px] min-w-[200px] flex-1 rounded-[10px] border border-[#263246] bg-[#172234] px-4 text-center text-[13px] text-[#f3f7ff] placeholder-[#71829e] outline-none focus:border-[#10b981]"
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="h-[43px] rounded-[10px] bg-[#090d16] px-4 text-[12px] font-semibold text-[#f3f7ff] transition-colors hover:bg-[#172234]"
                >
                  Send OTP
                </button>
              </div>

              {otpInfo && <p className="mt-2.5 text-[11px] text-[#10b981]">{otpInfo}</p>}

              <div className="mt-7">
                <p className="mb-2.5 text-[14px] text-[#96a4bb]">Verification Code</p>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex gap-2">
                    {otpDigits.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          otpRefs.current[i] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        aria-label={`OTP digit ${i + 1}`}
                        className="h-[41px] w-[37px] rounded-[8px] border border-[#263246] bg-[#172234] text-center text-[15px] font-bold text-[#f3f7ff] outline-none focus:border-[#10b981]"
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleVerifyEmail}
                    className="h-[43px] rounded-[10px] bg-[#10b981] px-4 text-[12px] font-bold text-[#090d16] transition-opacity hover:opacity-90"
                  >
                    Click to Verify
                  </button>
                </div>
              </div>

              {otpError && <p className="mt-3 text-[12px] text-[#f87171]">{otpError}</p>}
            </div>
          )}
        </div>

        {/* Identity Document Verification Card */}
        <div
          className={`rounded-[16px] border border-[#263246] bg-[#111827] p-7 ${
            verification.nicStatus === 'verified' || verification.nicStatus === 'unsuccessful'
              ? 'flex min-h-[151px] flex-col items-center justify-center gap-4'
              : ''
          }`}
        >
          {verification.nicStatus === 'verified' ? (
            <>
              <p className="text-center text-[19px] font-semibold text-[#10b981]">
                Identity Document Verification
                <br />
                Successfully!
              </p>
              <button
                type="button"
                onClick={resetNicSubmission}
                className="rounded-lg border border-[#263246] bg-[#172234] px-3 py-1.5 text-[11px] text-[#96a4bb] hover:text-white"
              >
                Re-upload documents
              </button>
            </>
          ) : verification.nicStatus === 'unsuccessful' ? (
            <>
              <p className="text-center text-[19px] font-semibold text-[#ef4444]">
                Identity Document Verification
                <br />
                Unsuccessful!
              </p>
              {verification.rejectionReason && (
                <p className="max-w-[340px] text-center text-[12px] text-[#96a4bb]">
                  {verification.rejectionReason}
                </p>
              )}
              <button
                type="button"
                onClick={resetNicSubmission}
                className="rounded-lg bg-[#10b981] px-4 py-2 text-[12px] font-semibold text-[#090d16]"
              >
                Try Again
              </button>
            </>
          ) : (
            <div>
              <h3 className="text-[17px] font-bold text-[#f3f7ff]">
                Identity Document Verification
              </h3>
              <p className="mt-1.5 text-[12px] text-[#96a4bb]">
                Upload NIC front/back or organization registration ID for review.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  ref={frontInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => handleFilePick('front', e)}
                />
                <button
                  type="button"
                  onClick={() => frontInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop('front', e)}
                  className="flex h-[122px] w-full flex-col items-center justify-center rounded-[12px] border border-dashed border-[#2f415d] bg-[#172234] px-4 text-center text-[13px] text-[#96a4bb] transition-colors hover:border-[#10b981] hover:text-[#f3f7ff]"
                >
                  {verification.nicFrontName ? (
                    <span className="truncate font-medium text-[#10b981]">
                      {verification.nicFrontName}
                    </span>
                  ) : (
                    <>
                      <span>Drag &amp; drop</span>
                      <span>front side of NIC</span>
                    </>
                  )}
                </button>

                <input
                  ref={backInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => handleFilePick('back', e)}
                />
                <button
                  type="button"
                  onClick={() => backInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop('back', e)}
                  className="flex h-[122px] w-full flex-col items-center justify-center rounded-[12px] border border-dashed border-[#2f415d] bg-[#172234] px-4 text-center text-[13px] text-[#96a4bb] transition-colors hover:border-[#10b981] hover:text-[#f3f7ff]"
                >
                  {verification.nicBackName ? (
                    <span className="truncate font-medium text-[#10b981]">
                      {verification.nicBackName}
                    </span>
                  ) : (
                    <>
                      <span>Drag &amp; drop</span>
                      <span>back side of NIC</span>
                    </>
                  )}
                </button>
              </div>

              {nicError && <p className="mt-3 text-[12px] text-[#f87171]">{nicError}</p>}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSubmitNic(true)}
                  className="h-[39px] rounded-[8px] border border-[#263246] bg-[#172234] px-3 text-[11px] text-[#96a4bb] hover:border-[#ef4444] hover:text-[#f87171]"
                >
                  Preview Reject
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmitNic(false)}
                  className="h-[39px] rounded-[8px] bg-[#10b981] px-5 text-[13px] font-bold text-[#090d16] transition-opacity hover:opacity-90"
                >
                  Submit
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
