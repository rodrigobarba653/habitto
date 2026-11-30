/** @jsxImportSource nativewind */
"use client";

import { useRouter } from "next/navigation";

import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function ActionsSearchApprovedScreen() {
  const router = useRouter();

  return (
    <OutcomeScreen
      railTitle="Solicitud aprobada"
      railDetail="Ya formas parte del domicilio."
      icon={<Icon name="check" size={52} color="#0C3D2E" />}
      circleClassName="bg-habitto-lime"
      title="Te aceptaron en el domicilio"
      body="Tu request fue aprobada. Entras al dashboard según el rol que pediste."
      actionLabel="Ir al dashboard"
      onAction={() => router.push("/dashboard")}
    />
  );
}
