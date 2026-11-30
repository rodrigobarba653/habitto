/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { Pressable, View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";

const options = [
  { id: "one", title: "Un solo edificio", detail: "El domicilio es un edificio." },
  { id: "multiple", title: "Varios edificios", detail: "Conjunto / torres bajo el mismo domicilio." },
] as const;

export function DomicilioBuildingsScreen() {
  const router = useRouter();
  const { draft, update } = useOnboardingDraft();

  return (
    <FlowScreen
      showProgress={false}
      footer={<BrandButton label="Continuar" onPress={() => router.push("/domicilio/building-setup")} />}
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">¿Uno o varios edificios?</Text>
      <Text className="mt-2 max-w-xl text-base text-neutral-500">
        Un domicilio puede agrupar uno o más edificios. Es solo organización visual y de administración.
      </Text>
      <View className="mt-8 max-w-xl gap-3">
        {options.map((option) => {
          const selected = draft.buildingCountMode === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => update({ buildingCountMode: option.id })}
              className={`rounded-2xl border px-4 py-4 ${
                selected ? "border-habitto-brand bg-habitto-mist" : "border-neutral-200 bg-white"
              }`}
            >
              <Text className="text-base font-semibold text-habitto-ink">{option.title}</Text>
              <Text className="mt-1 text-sm text-neutral-500">{option.detail}</Text>
            </Pressable>
          );
        })}
      </View>
    </FlowScreen>
  );
}
