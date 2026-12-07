"use client";
import AboutExperience from "./AboutExperience";
export default function AboutTabs({initialTrack,children}:{initialTrack:"professional"|"personal";children?:import("react").ReactNode}){return <AboutExperience locale="en" initialTrack={initialTrack}>{children}</AboutExperience>}
