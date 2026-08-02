type IconProps = {
  className?: string;
};

const base = "w-full h-full";

export function GolfBallIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
    >
      <circle cx="32" cy="30" r="18" />
      <circle cx="26" cy="22" r="1.3" />
      <circle cx="34" cy="21" r="1.3" />
      <circle cx="41" cy="26" r="1.3" />
      <circle cx="23" cy="30" r="1.3" />
      <circle cx="32" cy="30" r="1.3" />
      <circle cx="41" cy="33" r="1.3" />
      <circle cx="27" cy="38" r="1.3" />
      <circle cx="36" cy="38" r="1.3" />
      <path d="M12 54h40" opacity="0.5" />
    </svg>
  );
}

export function CourseFlagIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
    >
      <path d="M3 26c8-7 14-7 20-2.5s10 6.5 16 2 12-8 22-3" opacity="0.5" />
      <path d="M40 12v30" />
      <path d="M40 12l13 6-13 6" />
      <ellipse cx="40" cy="43" rx="8" ry="2.3" opacity="0.6" />
      <path d="M2 52c14-5 46-5 60 0" />
    </svg>
  );
}

export function NetworkIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
    >
      <path d="M32 16L15 27" opacity="0.6" />
      <path d="M32 16L49 27" opacity="0.6" />
      <path d="M15 27L21 47" opacity="0.6" />
      <path d="M49 27L43 47" opacity="0.6" />
      <path d="M21 47L43 47" opacity="0.6" />
      <circle cx="32" cy="16" r="3" />
      <circle cx="15" cy="27" r="3" />
      <circle cx="49" cy="27" r="3" />
      <circle cx="21" cy="47" r="3" />
      <circle cx="43" cy="47" r="3" />
    </svg>
  );
}
