/** @jsxImportSource nativewind */
"use client";

import { useRouter } from "next/navigation";
import { View } from "react-native";

import { BrandButton } from "../registration/brand-button";
import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function ActionsSearchPendingScreen() {
  const router = useRouter();

  return (
    <OutcomeScreen
      railTitle="Solicitud en espera"
      railDetail="El administrador del domicilio debe aprobar tu acceso."
      icon={<Icon name="clock" size={48} color="#0C3D2E" />}
      circleClassName="bg-amber-100"
      title="Solicitud enviada"
      body="El administrador del domicilio revisará tu request. Mientras tanto estás en espera."
      actionLabel="Simular aprobación"
      onAction={() => router.push("/actions/search-approved")}
      extra={
        <View className="mt-6 w-full max-w-xs">
          <BrandButton
            label="Simular rechazo"
            tone="outline"
            fullWidth
            onPress={() => router.push("/actions/search-rejected")}
          />
        </View>
      }
    />
  );
}
