/** @jsxImportSource nativewind */
"use client";

import {
  generateUnits,
  numberSchemes,
  previewNumberingExample,
  type NumberSchemeId,
} from "@habitto/shared";
import { Input, Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { Pressable, View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";

export function DomicilioUnitsScreen() {
  const router = useRouter();
  const { draft, updateBuilding } = useOnboardingDraft();

  const units = useMemo(() => {
    const floors = Number(draft.building.floors) || 1;
    const defaultUnitsPerFloor = Number(draft.building.defaultUnitsPerFloor) || 1;
    return generateUnits({
      floors,
      defaultUnitsPerFloor,
      irregularFloors: draft.building.irregularFloors,
      numberScheme: draft.building.numberScheme,
      useLetterPrefix: draft.building.useLetterPrefix,
      buildingLetter: draft.building.letter,
    });
  }, [draft.building]);

  const example = previewNumberingExample(
    draft.building.numberScheme,
    draft.building.useLetterPrefix,
    draft.building.letter,
  );

  return (
    <FlowScreen
      showProgress={false}
      footer={
        <BrandButton label="Crear departamentos" onPress={() => router.push("/domicilio/building-success")} />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Departamentos</Text>
      <Text className="mt-2 max-w-xl text-base text-neutral-500">
        Combina la numeración con una letra de edificio si aplica. Ej: letra + secuencial → A1, A2…
      </Text>

      <Text className="mb-2 mt-6 text-sm font-semibold text-habitto-ink">1. Numeración</Text>
      <View className="max-w-xl gap-2">
        {numberSchemes.map((scheme) => {
          const selected = draft.building.numberScheme === scheme.id;
          return (
            <Pressable
              key={scheme.id}
              onPress={() => updateBuilding({ numberScheme: scheme.id as NumberSchemeId })}
              className={`rounded-2xl border px-4 py-3 ${
                selected ? "border-habitto-brand bg-habitto-mist" : "border-neutral-200 bg-white"
              }`}
            >
              <Text className="text-base font-semibold text-habitto-ink">{scheme.label}</Text>
              <Text className="mt-1 text-sm text-neutral-500">{scheme.example}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text className="mb-2 mt-6 text-sm font-semibold text-habitto-ink">2. Prefijo de letra</Text>
      <Pressable
        onPress={() => updateBuilding({ useLetterPrefix: !draft.building.useLetterPrefix })}
        className={`max-w-xl rounded-2xl border px-4 py-4 ${
          draft.building.useLetterPrefix
            ? "border-habitto-brand bg-habitto-mist"
            : "border-neutral-200 bg-white"
        }`}
      >
        <Text className="text-base font-semibold text-habitto-ink">
          {draft.building.useLetterPrefix ? "Con letra al inicio" : "Sin letra"}
        </Text>
        <Text className="mt-1 text-sm text-neutral-500">
          Haz clic para {draft.building.useLetterPrefix ? "quitar" : "activar"} el prefijo del edificio.
        </Text>
      </Pressable>
      {draft.building.useLetterPrefix ? (
        <View className="mt-3 max-w-xl gap-2">
          <Text className="text-sm text-neutral-700">Letra del edificio</Text>
          <Input
            value={draft.building.letter}
            onChangeText={(letter) => updateBuilding({ letter })}
            maxLength={1}
            autoCapitalize="characters"
            className="h-12 rounded-xl bg-white text-base"
          />
        </View>
      ) : null}

      <View className="mt-6 max-w-xl rounded-2xl bg-habitto-mist px-4 py-3">
        <Text className="text-sm text-habitto-brand">Ejemplo combinado: {example}</Text>
      </View>

      <Text className="mb-2 mt-6 text-sm font-semibold text-habitto-ink">Preview ({units.length} depas)</Text>
      <View className="max-w-xl flex-row flex-wrap gap-2 rounded-2xl bg-white p-3">
        {units.slice(0, 24).map((unit) => (
          <View key={`${unit.floor}-${unit.indexOnFloor}`} className="rounded-lg bg-habitto-canvas px-2.5 py-1.5">
            <Text className="text-xs font-medium text-habitto-ink">{unit.label}</Text>
          </View>
        ))}
        {units.length > 24 ? (
          <View className="rounded-lg bg-habitto-mist px-2.5 py-1.5">
            <Text className="text-xs font-medium text-habitto-brand">+{units.length - 24} más</Text>
          </View>
        ) : null}
      </View>
    </FlowScreen>
  );
}
