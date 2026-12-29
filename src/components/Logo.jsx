export function Logo() {
  return (
    <span className="flex items-center gap-2 font-serif text-lg sm:gap-2.5 sm:text-xl font-extrabold whitespace-nowrap [font-stretch:80%]">
      <svg viewBox="0 0 28 32" className="h-8 w-7 shrink-0" aria-hidden="true">
        <path d="M0 32V14a14 14 0 0 1 28 0v18z" fill="currentColor" />
        <path d="M7 15h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zm12 1.5h1.5a2.7 2.7 0 0 1 0 5.4H19" fill="var(--ochre)" stroke="var(--ochre)" strokeWidth="1.5" />
      </svg>
      Tuf &amp; Bean
    </span>
  )
}
