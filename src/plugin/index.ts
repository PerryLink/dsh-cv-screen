import type { Context } from '@deepseek-ai/cordis'
import { CvScreenEngine } from '../core/engine.js'
import { createTools } from './tools.js'

export const name = 'dsh-cv-screen'
export const inject = ['tools']
export * from '../core/engine.js'

export async function apply(ctx: Context): Promise<void> {
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; uid?: number | null; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted || fiber?.uid === null) return
  const engine = new CvScreenEngine()
  const host = ctx as unknown as { tools?: { register: (t: unknown) => (() => void) | void }; effect?: (cb: () => (() => void) | void, label?: string) => void }
  const registerTools = () => {
    const disposers = createTools(engine).map((t) => host.tools?.register(t))
    return () => { for (let i = disposers.length - 1; i >= 0; i -= 1) disposers[i]?.() }
  }
  if (typeof host.effect === 'function') host.effect(registerTools, 'dsh-cv-screen: tools')
  else registerTools()
}
