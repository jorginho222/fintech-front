import { useDebugStore } from '@/store/debug-store'

// Only rendered on the dev server; production builds drop it along with the trigger param.
export function DebugModeToggle() {
  const enabled = useDebugStore((state) => state.xdebugEnabled)
  const toggle = useDebugStore((state) => state.toggleXdebug)

  if (!import.meta.env.DEV) {
    return null
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={toggle}
      title="Agrega XDEBUG_TRIGGER=1 a cada solicitud a la API"
      className={`fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium shadow-lg transition ${
        enabled
          ? 'border-amber-400 bg-amber-500 text-slate-950 hover:bg-amber-400'
          : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <span
        aria-hidden="true"
        className={`relative inline-block h-4 w-7 rounded-full transition ${enabled ? 'bg-slate-950/40' : 'bg-slate-700'}`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${enabled ? 'left-3.5' : 'left-0.5'}`}
        />
      </span>
      Modo depuración (Xdebug)
    </button>
  )
}
