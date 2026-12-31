export function Logo({ variant = 'wordmark', size = 32, className = '', decorative = false, title = 'EduoraLearn', accent = 'var(--color-primary)' }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap ${className}`} dir="ltr"
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': title })}>
      <svg viewBox="0 0 32 32" width={size} height={size}>
        <rect width="32" height="32" rx="9" fill="#0b5c43" />
        <path d="M16 6l9 7-9 7-9-7z" fill="#FFFFFF" />
        <path d="M7 19l9 7 9-7" fill="none" stroke="#c5f36a" strokeWidth="2.5" />
      </svg>
      {variant === 'wordmark' && <b className="text-lg">Eduora<span style={{ color: accent }}>Learn</span></b>}
    </span>
  );
}

export default Logo;
