import { useImageStore } from '../store/useImageStore'

export function Header() {
  const { theme, toggleTheme, locale, toggleLocale, t } = useImageStore()

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-surface">
      <div className="flex items-center gap-3">
        <svg
          className="w-8 h-8 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
        <h1 className="text-xl font-semibold text-text-primary">{t.app.title}</h1>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={toggleLocale}
          className="px-2.5 py-1.5 rounded-lg hover:bg-surface-hover text-text-secondary text-xs font-medium transition-colors border border-transparent hover:border-border"
        >
          {locale === 'en' ? '中文' : 'EN'}
        </button>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary transition-colors"
          title={theme === 'light' ? t.theme.light : t.theme.dark}
        >
          {theme === 'light' ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
