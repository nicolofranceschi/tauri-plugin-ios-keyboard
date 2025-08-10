import { invoke } from '@tauri-apps/api/core'
import { listen, UnlistenFn, EventCallback } from '@tauri-apps/api/event'

export async function ping(value: string): Promise<string | null> {
  return await invoke<{value?: string}>('plugin:keyboard|ping', {
    payload: {
      value,
    },
  }).then((r) => (r.value ? r.value : null));
}

export interface KeyboardEvent {
  eventType: 'will-show' | 'did-show' | 'will-hide' | 'did-hide'
  keyboardHeight: number
  animationDuration: number
}

export interface KeyboardState {
  isVisible: boolean
  height: number
  animationDuration: number
}

/**
 * Listen for keyboard events from the iOS plugin
 */
export async function onKeyboardEvent(
  callback: EventCallback<KeyboardEvent>
): Promise<UnlistenFn> {
  return await listen<KeyboardEvent>('plugin:keyboard::ios-keyboard-event', callback)
}

/**
 * Get the current keyboard state (if available)
 */
export async function getKeyboardState(): Promise<KeyboardState | null> {
  try {
    return await invoke<KeyboardState>('plugin:keyboard|get_keyboard_state')
  } catch {
    return null
  }
}
