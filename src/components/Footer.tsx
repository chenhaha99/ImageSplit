import { useImageStore } from '../store/useImageStore'

export function Footer() {
  const { t } = useImageStore()

  return (
    <footer className="px-6 py-3 border-t border-border bg-surface text-center">
      <p className="text-xs text-text-muted">
        {t.footer.text}
      </p>
    </footer>
  )
}
