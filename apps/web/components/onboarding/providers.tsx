/** @jsxImportSource nativewind */
"use client";

import type { ReactNode } from "react";

import { OnboardingProvider } from "../../features/onboarding/draft";
import { PreviewFab } from "./preview-fab";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <OnboardingProvider>
      {children}
      <PreviewFab />
    </OnboardingProvider>
  );
}
