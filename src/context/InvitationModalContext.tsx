"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type InvitationModalContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const InvitationModalContext = createContext<InvitationModalContextValue | null>(null);

export function InvitationModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <InvitationModalContext.Provider value={value}>
      {children}
    </InvitationModalContext.Provider>
  );
}

export function useInvitationModal() {
  const ctx = useContext(InvitationModalContext);
  if (!ctx) {
    throw new Error("useInvitationModal must be used within InvitationModalProvider");
  }
  return ctx;
}
