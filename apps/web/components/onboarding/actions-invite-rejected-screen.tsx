/** @jsxImportSource nativewind */
"use client";

import { useRouter } from "next/navigation";

import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function ActionsInviteRejectedScreen() {
  const router = useRouter();

  return (
    <OutcomeScreen
      railTitle="Invitación rechazada"
      railDetail="Puedes revisar otras invitaciones o buscar un domicilio."
      icon={<Icon name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title="Invitación rechazada"
      body="No te uniste a ese domicilio. Puedes revisar otras invitaciones o buscar uno."
      actionLabel="Volver a acciones"
      actionTone="brand"
      onAction={() => router.push("/actions")}
    />
  );
}
