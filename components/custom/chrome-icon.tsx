export function ChromeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#fff" />
      <path fill="#EA4335" d="M12 12 4.5 6.5A9.96 9.96 0 0 1 12 2c2.4 0 4.6.85 6.3 2.25L12 12z" />
      <path fill="#FBBC05" d="M12 12 5.2 19.5A9.96 9.96 0 0 1 2 12c0-1.7.4-3.3 1.2-4.7L12 12z" />
      <path fill="#34A853" d="M12 12l7.8-5.75A9.96 9.96 0 0 1 22 12c0 3.2-1.5 6-3.8 7.8L12 12z" />
      <path fill="#4285F4" d="M12 12V2c2.8 0 5.4 1.1 7.3 2.9L12 12z" />
      <circle cx="12" cy="12" r="3.5" fill="#fff" />
    </svg>
  )
}
