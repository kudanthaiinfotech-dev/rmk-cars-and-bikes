
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const InstallPWA = () => {
  const [installPrompt, setInstallPrompt] = useState(null)
  const [showBanner, setShowBanner] = useState(() => {
    if (typeof window === 'undefined') return false
    return !(
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    )
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!showBanner) return

    const handleBeforeInstall = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }

    const handleInstalled = () => {
      setShowBanner(false)
      setInstallPrompt(null)
    }

    window.addEventListener(
      'beforeinstallprompt',
      handleBeforeInstall
    )

    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstall
      )
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) {
      setMessage(
        'Open your browser menu and select Install app or Add to Home Screen.'
      )
      return
    }

    installPrompt.prompt()

    const result = await installPrompt.userChoice

    if (result.outcome === 'accepted') {
      setShowBanner(false)
    }

    setInstallPrompt(null)
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-20 right-4 z-[99999] w-[320px] sm:w-[360px] max-w-[calc(100vw-2rem)]">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-[#101a30] p-3 shadow-2xl">
        <img
          src="/pwa-192x192.png"
          alt="RMK Cars & Bikes"
          className="h-11 w-11 shrink-0 rounded-xl border border-white/20 object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
            Install RMK Cars &amp; Bikes
          </h3>
          <p className="mt-0.5 text-[11px] sm:text-xs text-slate-300 leading-snug">
            Faster access &amp; easy vehicle enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={handleInstall}
          className="shrink-0 rounded-lg bg-green-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-green-700 cursor-pointer"
        >
          Install
        </button>

        <button
          type="button"
          onClick={() => setShowBanner(false)}
          aria-label="Close install banner"
          className="shrink-0 rounded-full bg-slate-700 p-1.5 text-white hover:bg-slate-600 cursor-pointer"
        >
          <X size={15} />
        </button>
      </div>

      {message && (
        <p className="mt-1.5 rounded-lg bg-slate-900 p-2 text-[11px] text-white shadow-lg">
          {message}
        </p>
      )}
    </div>
  )
}

export default InstallPWA
