"use client";

import React, { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { ACCOMMODATION_CONCEPTS } from "@/data/retreat";
import { LineReveal } from "@/components/animations/LineReveal";
import { LiquidButton } from "@/components/animations/LiquidButton";
import { EditorialEyebrow } from "@/components/ui/FieldGraphics";

export function Reservation() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [preference, setPreference] = useState(ACCOMMODATION_CONCEPTS[0].name);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <section className="bg-[#DFD5C0] py-24 text-[#203B30] md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 rounded-[2px] bg-[#F1EBDD] p-7 sm:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:p-14">
          <div className="flex flex-col justify-between">
            <div>
              <EditorialEyebrow>Plan a stay</EditorialEyebrow>
              <LineReveal
                as="h2"
                lines={["Find your own kind", "of stillness."]}
                className="mt-3 font-display text-[clamp(2.2rem,4vw,4.2rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[#203B30]"
              />
              <p className="mt-5 max-w-md text-[17px] leading-[1.65] text-[#203B30]/80">
                Select concept dates and accommodation preferences along the Chitwan
                floodplain corridor.
              </p>
            </div>

            <div className="mt-8 border-t border-[#203B30]/12 pt-5 text-[14px] leading-relaxed text-[#545D53]">
              <strong className="font-medium text-[#203B30]">Concept demo:</strong>{" "}
              Saal &amp; Silt is a creative hospitality concept without a live booking
              backend. Submitting this form previews the confirmation state without creating
              an actual reservation.
            </div>
          </div>

          <div>
            {!confirmed ? (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-arrival"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Arrival date
                  </label>
                  <input
                    id="res-arrival"
                    type="date"
                    required
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-[#203B30]/20 bg-[#F7F3EA] px-3.5 py-3 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-departure"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Departure date
                  </label>
                  <input
                    id="res-departure"
                    type="date"
                    required
                    min={arrival || undefined}
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-[#203B30]/20 bg-[#F7F3EA] px-3.5 py-3 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Number of guests
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-[#203B30]/20 bg-[#F7F3EA] px-3.5 py-3 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6">6 Guests</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-preference"
                    className="block text-[13px] font-medium text-[#203B30]/80"
                  >
                    Accommodation preference
                  </label>
                  <select
                    id="res-preference"
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-[#203B30]/20 bg-[#F7F3EA] px-3.5 py-3 text-base text-[#203B30] outline-none focus:border-[#A85F43]"
                  >
                    {ACCOMMODATION_CONCEPTS.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 sm:col-span-2">
                  <LiquidButton
                    type="submit"
                    variant="forest"
                    size="lg"
                    withArrow
                    className="w-full"
                  >
                    Check availability
                  </LiquidButton>
                </div>
              </form>
            ) : (
              <div
                role="status"
                className="flex h-full flex-col justify-center rounded-[2px] border border-[#203B30]/15 bg-[#F7F3EA] p-7"
              >
                <CheckCircle2 size={30} strokeWidth={1.5} className="text-[#A85F43]" />
                <h3 className="mt-4 font-display text-3xl font-normal">
                  Concept availability previewed
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#203B30]/82">
                  Preview recorded for <strong>{preference}</strong> ({guests}{" "}
                  {guests === "1" ? "guest" : "guests"}) from{" "}
                  <strong>{arrival}</strong> to <strong>{departure}</strong>. Because Saal
                  &amp; Silt is a design concept, no real reservation was made.
                </p>
                <div className="mt-6">
                  <LiquidButton
                    variant="outline-forest"
                    onClick={() => setConfirmed(false)}
                  >
                    Modify dates
                  </LiquidButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
