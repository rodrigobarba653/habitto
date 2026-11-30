/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";

export function DashboardScreen() {
  const router = useRouter();
  const { draft } = useOnboardingDraft();
  const roleLabel =
    draft.role === "administrator" ? "Administrador" : draft.role === "council_member" ? "Comité" : "Sin rol asignado";

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={<BrandButton label="Volver a welcome" tone="outline" onPress={() => router.replace("/welcome")} />}
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Dashboard</Text>
      <Text className="mt-2 text-base text-neutral-500">Dummy por ahora. Luego lo armamos bien.</Text>
      <View className="mt-8 max-w-xl gap-3 rounded-2xl bg-white px-4 py-5">
        <Text className="text-sm text-neutral-500">Usuario</Text>
        <Text className="text-lg font-semibold text-habitto-ink">{draft.fullName}</Text>
        <Text className="text-sm text-neutral-500">Rol</Text>
        <Text className="text-lg font-semibold text-habitto-ink">{roleLabel}</Text>
        {draft.domicilio.name ? (
          <>
            <Text className="mt-2 text-sm text-neutral-500">Domicilio</Text>
            <Text className="text-base text-habitto-ink">{draft.domicilio.name}</Text>
          </>
        ) : null}
      </View>
    </FlowScreen>
  );
}
