import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react'
import { ContactModal } from './ContactModal'

type ContactModalContextValue = { openContact: () => void }

const ContactModalContext = createContext<ContactModalContextValue | null>(null)

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openContact = useCallback(() => {
    dialogRef.current?.showModal()
  }, [])

  return (
    <ContactModalContext.Provider value={{ openContact }}>
      {children}
      <ContactModal ref={dialogRef} />
    </ContactModalContext.Provider>
  )
}

export function useContactModal() {
  const context = useContext(ContactModalContext)
  if (!context) throw new Error('useContactModal must be used inside <ContactModalProvider>')
  return context
}
