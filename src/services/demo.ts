import type { StateStorage } from 'zustand/middleware'
import { localAssistant, type Assistant } from '../core/model'

// The browser adapter never delivers messages or submits service requests.
export interface Services {
  storage: StateStorage
  assistant: Assistant
  invitationToken: () => string
}
export const services: Services = {
  storage: {
    getItem: (key) => localStorage.getItem(key),
    setItem: (key, value) => localStorage.setItem(key, value),
    removeItem: (key) => localStorage.removeItem(key),
  },
  assistant: localAssistant,
  invitationToken: () => crypto.randomUUID().slice(0, 8),
}
