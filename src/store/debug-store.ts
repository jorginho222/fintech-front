import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface DebugState {
  // Dev-only: when on, every API request carries XDEBUG_TRIGGER=1 to start a backend step-debug session.
  xdebugEnabled: boolean
  toggleXdebug: () => void
}

export const useDebugStore = create<DebugState>()(
  persist(
    (set) => ({
      xdebugEnabled: false,
      toggleXdebug: () => set((state) => ({ xdebugEnabled: !state.xdebugEnabled })),
    }),
    { name: 'debug' },
  ),
)
