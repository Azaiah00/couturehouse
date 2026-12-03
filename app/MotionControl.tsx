"use client";

import { useEffect, useState } from "react";

export default function MotionControl() {
  const [paused, setPaused] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = paused || systemReduced ? "paused" : "running";
    return () => { delete document.documentElement.dataset.motion; };
  }, [paused, systemReduced]);

  return <button className="motion-control" type="button" aria-pressed={paused || systemReduced}
    disabled={systemReduced} onClick={() => setPaused(value => !value)}
    title={systemReduced ? "Your device’s reduced-motion setting is respected" : "Pause or resume background animation"}>
    {systemReduced ? "Motion reduced" : paused ? "Resume motion" : "Pause motion"}
  </button>;
}
