/** @jsxImportSource nativewind */
"use client";

import { useRouter } from "next/navigation";

import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function DomicilioContractRejectedScreen() {
  const router = useRouter();

  return (
    <OutcomeScreen
      railTitle="Firma negada"
      railDetail="El contrato del domicilio no se completó."
      icon={<Icon name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title="Firma negada"
      body="No se completó la firma del contrato. Puedes intentarlo de nuevo cuando estés listo."
      actionLabel="Volver a firmar"
      actionTone="brand"
      support
      onAction={() => router.push("/domicilio/contract")}
    />
  );
}
