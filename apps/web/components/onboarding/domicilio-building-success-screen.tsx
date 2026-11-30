/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";
import { Icon } from "../registration/icon";

export function DomicilioBuildingSuccessScreen() {
  const router = useRouter();
  const { draft, update, updateBuilding } = useOnboardingDraft();

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <View className="flex-row gap-3">
          <BrandButton
            label="Crear otro edificio"
            tone="outline"
            onPress={() => {
              update({ buildingCountMode: "multiple" });
              updateBuilding({
                name: "",
                letter: "",
                floors: "4",
                defaultUnitsPerFloor: "4",
                irregularFloors: {},
              });
              router.push("/domicilio/building-setup");
            }}
          />
          <BrandButton label="Continuar al dashboard" tone="lime" onPress={() => router.push("/dashboard")} />
        </View>
      }
    >
      <View className="flex-row items-center gap-12 py-8">
        <View className="h-28 w-28 items-center justify-center rounded-full bg-habitto-lime">
          <Icon name="check" size={52} color="#0C3D2E" />
        </View>
        <View className="flex-1">
          <Text className="text-4xl font-bold leading-[44px] tracking-tight text-habitto-ink">
            ¡Edificio creado con éxito!
          </Text>
          <Text className="mt-3 max-w-xl text-base leading-6 text-neutral-500">
            {draft.building.name || "Tu edificio"} ya tiene departamentos configurados. Puedes agregar otro edificio al
            mismo domicilio o ir al dashboard.
          </Text>
        </View>
      </View>
    </FlowScreen>
  );
}
