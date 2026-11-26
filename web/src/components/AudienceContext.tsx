"use client";

import React, { createContext, useContext, useState } from "react";

export type AudienceMode = "story" | "brief";

interface AudienceContextValue {
  mode: AudienceMode;
  toggleMode: () => void;
  setMode: (mode: AudienceMode) => void;
}

const AudienceContext = createContext<AudienceContextValue>({
  mode: "story",
  toggleMode: () => {},
  setMode: () => {},
});

export function AudienceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<AudienceMode>("story");

  const toggleMode = () => {
    setMode((prev) => (prev === "story" ? "brief" : "story"));
  };

  return (
    <AudienceContext.Provider value={{ mode, toggleMode, setMode }}>
      {children}
    </AudienceContext.Provider>
  );
}

export function useAudience() {
  return useContext(AudienceContext);
}
