/** @jsxImportSource nativewind */
"use client";

import { useRouter } from "next/navigation";

import { signupCopy } from "../../features/onboarding/copy";
import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function SignupApprovedScreen() {
  const router = useRouter();

  return (
    <OutcomeScreen
      railTitle="Identidad verificada"
      railDetail="Tu cuenta quedó aprobada."
      icon={<Icon name="check" size={52} color="#0C3D2E" />}
      circleClassName="bg-habitto-lime"
      title={signupCopy.approved.title}
      body={signupCopy.approved.body}
      actionLabel="Ir a acciones iniciales"
      onAction={() => router.push("/actions")}
    />
  );
}
