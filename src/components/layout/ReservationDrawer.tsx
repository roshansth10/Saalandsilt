"use client";

import React, { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Users, X } from "lucide-react";
import { ACCOMMODATION_CONCEPTS } from "@/data/retreat";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { useReservation } from "@/components/layout/ReservationContext";

export function ReservationDrawer() {
  const { isOpen, closeReservation, preselectedStay } = useReservation();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [stayType, setStayType] = useState("Forest Retreat");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setStayType(preselectedStay ?? ACCOMMODATION_CONCEPTS[0].name);
    }
  }, [isOpen, preselectedStay]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReservation();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeReservation]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saal & Silt concept reservation inquiry"
      className="fixed inset-0 z-[100] flex justify-end bg-[#182A23]/75 backdrop-blur-sm"
      onClick={closeReservation}
    >
      <div
        className="relative flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#203B30]/15 bg-[#F1EBDD] p-6 text-[#203B30] shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between border-b border-[#203B30]/15 pb-5">
            <div>
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#A85F43]">
                Chitwan, Nepal · Concept Stay
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-normal tracking-[-0.02em]">
                Reserve your stay
              </h2>
            </div>
            <button
              type="button"
              onClick={closeReservation}
              aria-label="Close reservation drawer"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[2px] border border-[#203B30]/25 text-[#203B30] hover:border-[#A85F43] hover:text-[#A85F43]"
            >
              <X size={16} strokeWidth={1.6} />
            </button>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="drawer-arrival"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Arrival date
                  </label>
                  <input
                    id="drawer-arrival"
                    type="date"
                    required
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-[#203B30]/22 bg-[#F7F3EA] px-3 py-2.5 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="drawer-departure"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Departure date
                  </label>
                  <input
                    id="drawer-departure"
                    type="date"
                    required
                    min={arrival || undefined}
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-[#203B30]/22 bg-[#F7F3EA] px-3 py-2.5 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="drawer-guests"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Number of guests
                  </label>
                  <div className="relative mt-2 flex items-center">
                    <Users size={14} className="pointer-events-none absolute left-3 text-[#A85F43]" />
                    <select
                      id="drawer-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded-[2px] border border-[#203B30]/22 bg-[#F7F3EA] py-2.5 pl-9 pr-3 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests (Family)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-stay"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Accommodation concept
                  </label>
                  <select
                    id="drawer-stay"
                    value={stayType}
                    onChange={(e) => setStayType(e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-[#203B30]/22 bg-[#F7F3EA] px-3 py-2.5 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                  >
                    {ACCOMMODATION_CONCEPTS.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="drawer-name"
                  className="block text-[13px] font-medium text-[#203B30]/80"
                >
                  Guest name
                </label>
                <input
                  id="drawer-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-2 w-full rounded-[2px] border border-[#203B30]/22 bg-[#F7F3EA] px-3 py-2.5 text-base text-[#203B30] outline-none placeholder:text-[#545D53]/60 focus:border-[#A85F43]"
                />
              </div>

              <div>
                <label
                  htmlFor="drawer-email"
                  className="block text-[13px] font-medium text-[#203B30]/80"
                >
                  Email address
                </label>
                <input
                  id="drawer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-2 w-full rounded-[2px] border border-[#203B30]/22 bg-[#F7F3EA] px-3 py-2.5 text-base text-[#203B30] outline-none placeholder:text-[#545D53]/60 focus:border-[#A85F43]"
                />
              </div>

              <div className="rounded-[2px] border border-[#203B30]/14 bg-[#DFD5C0]/55 p-3.5 text-sm leading-relaxed text-[#203B30]/80">
                Saal &amp; Silt is a creative hospitality concept. Submitting this form
                previews the availability flow without making a live reservation.
              </div>

              <LiquidButton type="submit" variant="forest" size="lg" withArrow className="w-full">
                Check availability
              </LiquidButton>
            </form>
          ) : (
            <div className="mt-10 rounded-[2px] border border-[#203B30]/18 bg-[#F7F3EA] p-6">
              <CheckCircle2 size={32} strokeWidth={1.5} className="text-[#A85F43]" />
              <h3 className="mt-4 font-display text-3xl font-normal">
                Demo availability previewed
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#203B30]/80">
                Thank you, {name}. Your concept inquiry for{" "}
                <strong>{stayType}</strong> ({guests}{" "}
                {guests === "1" ? "guest" : "guests"}, {arrival} to {departure}) was
                captured in this interactive demo. No live booking or charge was made.
              </p>
              <div className="mt-6">
                <LiquidButton variant="outline-forest" onClick={closeReservation}>
                  Return to retreat
                </LiquidButton>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 border-t border-[#203B30]/12 pt-4 text-sm text-[#545D53]">
          Saal &amp; Silt · Chitwan, Nepal
        </p>
      </div>
    </div>
  );
}
