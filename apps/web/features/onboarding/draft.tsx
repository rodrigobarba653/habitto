"use client";

import type { NumberSchemeId, OnboardingRole } from "@habitto/shared";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type IdentityDocumentId = "ine" | "passport" | "license";

export type OnboardingDraft = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  document: IdentityDocumentId;
  selfieCaptured: boolean;
  documentCaptured: boolean;
  role: OnboardingRole | null;
  domicilio: {
    name: string;
    address: string;
    location: string;
    proofCaptured: boolean;
  };
  committeeInviteEmail: string;
  committeeAccepted: boolean;
  documentsReviewReady: boolean;
  buildingCountMode: "one" | "multiple";
  building: {
    name: string;
    letter: string;
    floors: string;
    defaultUnitsPerFloor: string;
    irregularFloors: Record<number, number>;
    numberScheme: NumberSchemeId;
    useLetterPrefix: boolean;
  };
};

type OnboardingContextValue = {
  draft: OnboardingDraft;
  update: (patch: Partial<OnboardingDraft>) => void;
  updateDomicilio: (patch: Partial<OnboardingDraft["domicilio"]>) => void;
  updateBuilding: (patch: Partial<OnboardingDraft["building"]>) => void;
};

const defaultDraft: OnboardingDraft = {
  fullName: "Juan Pérez García",
  email: "juan@ejemplo.com",
  phone: "55 1234 5678",
  password: "habitto",
  document: "ine",
  selfieCaptured: false,
  documentCaptured: false,
  role: null,
  domicilio: {
    name: "Residencial Los Pinos",
    address: "Av. Reforma 123, Col. Juárez, CDMX",
    location: "19.4326, -99.1332",
    proofCaptured: false,
  },
  committeeInviteEmail: "comite@ejemplo.com",
  committeeAccepted: false,
  documentsReviewReady: false,
  buildingCountMode: "one",
  building: {
    name: "Torre A",
    letter: "A",
    floors: "4",
    defaultUnitsPerFloor: "4",
    irregularFloors: { 1: 2 },
    numberScheme: "floor_zero_unit",
    useLetterPrefix: true,
  },
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(defaultDraft);
  const value = useMemo(
    () => ({
      draft,
      update: (patch: Partial<OnboardingDraft>) => {
        setDraft((current) => ({ ...current, ...patch }));
      },
      updateDomicilio: (patch: Partial<OnboardingDraft["domicilio"]>) => {
        setDraft((current) => ({
          ...current,
          domicilio: { ...current.domicilio, ...patch },
        }));
      },
      updateBuilding: (patch: Partial<OnboardingDraft["building"]>) => {
        setDraft((current) => ({
          ...current,
          building: { ...current.building, ...patch },
        }));
      },
    }),
    [draft],
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboardingDraft() {
  const value = useContext(OnboardingContext);
  if (!value) {
    throw new Error("useOnboardingDraft must be used inside the onboarding flow");
  }
  return value;
}
