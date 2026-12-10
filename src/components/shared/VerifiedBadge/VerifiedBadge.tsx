// The blue verified badge: a scalloped seal with a white tick. With a label it is read out ("Verified"); without one
// it is decoration beside text that already says what it vouches for.
type VerifiedBadgeProps = { className?: string; label?: string };

export function VerifiedBadge({ className, label }: VerifiedBadgeProps) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg className={className} viewBox="0 0 24 24" {...a11y}>
      <path
        fill="#1D9BF0"
        d="M14.43 2.92Q17.60 2.30 18.65 5.35Q21.70 6.40 21.08 9.57Q23.20 12.00 21.08 14.43Q21.70 17.60 18.65 18.65Q17.60 21.70 14.43 21.08Q12.00 23.20 9.57 21.08Q6.40 21.70 5.35 18.65Q2.30 17.60 2.92 14.43Q0.80 12.00 2.92 9.57Q2.30 6.40 5.35 5.35Q6.40 2.30 9.57 2.92Q12.00 0.80 14.43 2.92Z"
      />
      <path d="M7.6 12.4l3 3 5.8-6.2" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
