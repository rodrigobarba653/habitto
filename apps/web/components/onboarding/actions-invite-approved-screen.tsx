/** @jsxImportSource nativewind */
"use client";

import { useRouter } from "next/navigation";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function ActionsInviteApprovedScreen() {
  const router = useRouter();
  const { draft } = useOnboardingDraft();
  const roleLabel = draft.role === "administrator" ? "administrador" : "comité";

  return (
    <OutcomeScreen
      railTitle="Invitación aceptada"
      railDetail="Ya formas parte del domicilio."
      icon={<Icon name="check" size={52} color="#0C3D2E" />}
      circleClassName="bg-habitto-lime"
      title="Invitación aceptada"
      body={`Entraste al domicilio como ${roleLabel}. Tu dashboard depende de ese rol.`}
      actionLabel="Ir al dashboard"
      onAction={() => router.push("/dashboard")}
    />
  );
}
