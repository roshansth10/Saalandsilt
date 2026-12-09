"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface ReservationContextValue {
  isOpen: boolean;
  preselectedStay: string | null;
  openReservation: (stayName?: string) => void;
  closeReservation: () => void;
}

const ReservationContext = createContext<ReservationContextValue>({
  isOpen: false,
  preselectedStay: null,
  openReservation: () => {},
  closeReservation: () => {},
});

export function useReservation() {
  return useContext(ReservationContext);
}

export function ReservationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedStay, setPreselectedStay] = useState<string | null>(null);
  const { stop, start } = useSmoothScroll();

  const openReservation = useCallback(
    (stayName?: string) => {
      setPreselectedStay(stayName ?? null);
      setIsOpen(true);
      stop();
    },
    [stop],
  );

  const closeReservation = useCallback(() => {
    setIsOpen(false);
    start();
  }, [start]);

  return (
    <ReservationContext.Provider
      value={{
        isOpen,
        preselectedStay,
        openReservation,
        closeReservation,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}
