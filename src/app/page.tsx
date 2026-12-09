import React from "react";
import { Hero } from "@/components/sections/Hero";
import { LandscapeIntroduction } from "@/components/sections/LandscapeIntroduction";
import { RiverJourney } from "@/components/sections/RiverJourney";
import { LandscapeStory } from "@/components/sections/LandscapeStory";
import { StoryStatement } from "@/components/sections/StoryStatement";
import { Accommodation } from "@/components/sections/Accommodation";
import { Experiences } from "@/components/sections/Experiences";
import { TharuHeritage } from "@/components/sections/TharuHeritage";
import { DayInTheTerai } from "@/components/sections/DayInTheTerai";
import { Gallery } from "@/components/sections/Gallery";
import { ResponsibleWilderness } from "@/components/sections/ResponsibleWilderness";
import { Reservation } from "@/components/sections/Reservation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LandscapeIntroduction />
      <RiverJourney />
      <LandscapeStory />
      <StoryStatement />
      <Accommodation />
      <Experiences />
      <TharuHeritage />
      <DayInTheTerai />
      <Gallery />
      <ResponsibleWilderness />
      <Reservation />
    </>
  );
}
