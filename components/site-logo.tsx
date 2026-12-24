export function SiteLogo() {
  return (
    <span className="logo-lockup">
      <svg
        className="logo-mark"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="31" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        <path
          d="M10 33.5C16.8 22.8 24.2 18 32 18c7.8 0 15.2 4.8 22 15.5C47.2 44.2 39.8 49 32 49c-7.8 0-15.2-4.8-22-15.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="33.5" r="6.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="32" cy="33.5" r="2.4" fill="currentColor" />
        <path
          d="M14.5 24.2c1.4-2.4 2.2-4.6 2.4-6.6M20.2 20.6c.7-2.5.8-4.8.4-6.8M26.4 18.6c.2-2.6-.2-4.8-1.1-6.7M32 18c0-2.7-.6-5-1.7-6.8M37.6 18.6c-.2-2.6.2-4.8 1.1-6.7M43.8 20.6c-.7-2.5-.8-4.8-.4-6.8M49.5 24.2c-1.4-2.4-2.2-4.6-2.4-6.6"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <span className="logo-text">
        <span className="serif">Silvana</span>
        <span className="logo-sub">Eyelashes</span>
      </span>
    </span>
  );
}
