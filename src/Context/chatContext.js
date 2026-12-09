import { createContext, useContext } from 'react'

export const ChatContext = createContext(null)

export function useChats() {
  return useContext(ChatContext)
}
