/** @jsxImportSource nativewind */
"use client";

import { Input, Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";
import { Icon } from "../registration/icon";

export function DomicilioBuildingSetupScreen() {
  const router = useRouter();
  const { draft, updateBuilding } = useOnboardingDraft();
  const [hasIrregularFloors, setHasIrregularFloors] = useState(
    Object.keys(draft.building.irregularFloors).length > 0,
  );
  const [irregularFloor, setIrregularFloor] = useState("1");
  const [irregularCount, setIrregularCount] = useState("2");
  const [error, setError] = useState("");

  const irregularList = useMemo(
    () =>
      Object.entries(draft.building.irregularFloors)
        .map(([floor, count]) => ({ floor: Number(floor), count }))
        .sort((a, b) => a.floor - b.floor),
    [draft.building.irregularFloors],
  );

  function toggleIrregular(next: boolean) {
    setHasIrregularFloors(next);
    if (!next) {
      updateBuilding({ irregularFloors: {} });
    }
  }

  return (
    <FlowScreen
      showProgress={false}
      footer={
        <BrandButton
          label="Definir departamentos"
          onPress={() => {
            const floors = Number(draft.building.floors);
            const units = Number(draft.building.defaultUnitsPerFloor);
            if (
              !draft.building.name.trim() ||
              !Number.isFinite(floors) ||
              floors < 1 ||
              !Number.isFinite(units) ||
              units < 1
            ) {
              setError("Revisa nombre, pisos y departamentos por piso.");
              return;
            }
            setError("");
            router.push("/domicilio/units");
          }}
        />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Alta de edificio</Text>
      <Text className="mt-2 max-w-xl text-base text-neutral-500">
        Indica pisos y departamentos. Si un piso es irregular, actívalo abajo.
      </Text>
      <View className="mt-8 max-w-xl gap-5">
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Nombre del edificio</Text>
          <Input
            value={draft.building.name}
            onChangeText={(name) => updateBuilding({ name })}
            className="h-12 rounded-xl bg-white text-base"
          />
        </View>
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Letra / torre (opcional)</Text>
          <Input
            value={draft.building.letter}
            onChangeText={(letter) => updateBuilding({ letter })}
            className="h-12 rounded-xl bg-white text-base"
            maxLength={1}
            autoCapitalize="characters"
          />
        </View>
        <View className="flex-row gap-3">
          <View className="flex-1 gap-2">
            <Text className="text-sm text-neutral-700">Pisos</Text>
            <Input
              value={draft.building.floors}
              onChangeText={(floors) => updateBuilding({ floors })}
              keyboardType="number-pad"
              className="h-12 rounded-xl bg-white text-base"
            />
          </View>
          <View className="flex-1 gap-2">
            <Text className="text-sm text-neutral-700">Depas / piso</Text>
            <Input
              value={draft.building.defaultUnitsPerFloor}
              onChangeText={(defaultUnitsPerFloor) => updateBuilding({ defaultUnitsPerFloor })}
              keyboardType="number-pad"
              className="h-12 rounded-xl bg-white text-base"
            />
          </View>
        </View>

        <Pressable
          onPress={() => toggleIrregular(!hasIrregularFloors)}
          className="flex-row items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-4"
        >
          <View
            className={`h-6 w-6 items-center justify-center rounded-md border ${
              hasIrregularFloors ? "border-habitto-coral bg-habitto-coral" : "border-neutral-300 bg-white"
            }`}
          >
            {hasIrregularFloors ? <Icon name="check" size={14} color="#FFFFFF" /> : null}
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-habitto-ink">
              Hay pisos con número de departamentos irregular
            </Text>
            <Text className="mt-0.5 text-xs text-neutral-500">
              Ej. piso 1 con 2 depas por jardín; el resto con 4.
            </Text>
          </View>
        </Pressable>

        {hasIrregularFloors ? (
          <View className="rounded-2xl border border-neutral-200 bg-white px-4 py-4">
            <Text className="text-sm font-semibold text-habitto-ink">Pisos irregulares</Text>
            <Text className="mt-1 text-xs text-neutral-500">
              Puedes agregar varios. Usa + para sumar otro y × para borrar uno.
            </Text>
            <View className="mt-3 flex-row items-end gap-2">
              <View className="flex-1 gap-1">
                <Text className="text-xs font-medium text-neutral-600">Número de piso</Text>
                <Input
                  value={irregularFloor}
                  onChangeText={setIrregularFloor}
                  keyboardType="number-pad"
                  placeholder="Ej. 1"
                  className="h-12 rounded-xl bg-habitto-canvas text-base"
                />
              </View>
              <View className="flex-1 gap-1">
                <Text className="text-xs font-medium text-neutral-600">Cantidad de depas</Text>
                <Input
                  value={irregularCount}
                  onChangeText={setIrregularCount}
                  keyboardType="number-pad"
                  placeholder="Ej. 2"
                  className="h-12 rounded-xl bg-habitto-canvas text-base"
                />
              </View>
              <Pressable
                accessibilityLabel="Agregar piso irregular"
                onPress={() => {
                  const floor = Number(irregularFloor);
                  const count = Number(irregularCount);
                  if (!Number.isFinite(floor) || floor < 1 || !Number.isFinite(count) || count < 1) return;
                  updateBuilding({
                    irregularFloors: { ...draft.building.irregularFloors, [floor]: count },
                  });
                  setIrregularFloor(String(floor + 1));
                }}
                className="h-12 w-12 items-center justify-center rounded-xl bg-habitto-brand hover:opacity-90"
              >
                <Text className="text-2xl font-semibold leading-7 text-white">+</Text>
              </Pressable>
            </View>
            <View className="mt-4 gap-2">
              {irregularList.length === 0 ? (
                <Text className="text-sm text-neutral-400">Aún no agregaste pisos irregulares.</Text>
              ) : (
                irregularList.map((item) => (
                  <View
                    key={item.floor}
                    className="flex-row items-center gap-3 rounded-xl bg-habitto-canvas px-3 py-3"
                  >
                    <View className="flex-1">
                      <Text className="text-sm font-semibold text-habitto-ink">Piso {item.floor}</Text>
                      <Text className="text-xs text-neutral-500">{item.count} departamentos</Text>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Quitar piso ${item.floor}`}
                      onPress={() => {
                        const next = { ...draft.building.irregularFloors };
                        delete next[item.floor];
                        updateBuilding({ irregularFloors: next });
                      }}
                      className="h-9 w-9 items-center justify-center rounded-full bg-white hover:bg-neutral-100"
                    >
                      <Icon name="close" size={18} color="#FF725E" />
                    </Pressable>
                  </View>
                ))
              )}
            </View>
          </View>
        ) : null}
        {error ? <Text className="text-sm text-red-600">{error}</Text> : null}
      </View>
    </FlowScreen>
  );
}
