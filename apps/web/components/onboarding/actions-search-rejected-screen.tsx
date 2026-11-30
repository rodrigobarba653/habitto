/** @jsxImportSource nativewind */
"use client";

import { useRouter } from "next/navigation";

import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function ActionsSearchRejectedScreen() {
  const router = useRouter();

  return (
    <OutcomeScreen
      railTitle="Solicitud negada"
      railDetail="El administrador del domicilio no aprobó tu acceso."
      icon={<Icon name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title="Solicitud negada"
      body="El administrador del domicilio rechazó tu request. Puedes buscar otro o esperar una invitación."
      actionLabel="Volver a acciones"
      actionTone="brand"
      support
      onAction={() => router.push("/actions")}
    />
  );
}
