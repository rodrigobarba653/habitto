/** @jsxImportSource nativewind */
"use client";

import type { OnboardingRole } from "@habitto/shared";
import { Input, Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";

import { mockDomicilios } from "../../features/onboarding/copy";
import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";
import { Icon } from "../registration/icon";

const roleOptions = [
  { id: "administrator", label: "Administrador" },
  { id: "council_member", label: "Comité" },
] as const;

export function ActionsSearchScreen() {
  const router = useRouter();
  const { update } = useOnboardingDraft();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [role, setRole] = useState<OnboardingRole>("council_member");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return mockDomicilios;
    return mockDomicilios.filter(
      (d) => d.name.toLowerCase().includes(q) || d.address.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <FlowScreen
      showProgress={false}
      footer={
        <BrandButton
          label="Enviar solicitud"
          onPress={() => {
            if (!selectedId) return;
            update({ role });
            router.push("/actions/search-pending");
          }}
        />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Buscar domicilio</Text>
      <Text className="mt-2 text-base text-neutral-500">
        El administrador del domicilio recibirá tu request por correo.
      </Text>
      <View className="mt-6 max-w-xl gap-2">
        <Input
          value={query}
          onChangeText={setQuery}
          placeholder="Nombre o dirección"
          className="h-12 rounded-xl bg-white text-base"
        />
      </View>
      <View className="mt-4 max-w-xl gap-2">
        {results.map((item) => {
          const selected = selectedId === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => setSelectedId(item.id)}
              className={`rounded-2xl border px-4 py-3 ${
                selected ? "border-habitto-brand bg-habitto-mist" : "border-neutral-200 bg-white"
              }`}
            >
              <Text className="text-base font-semibold text-habitto-ink">{item.name}</Text>
              <Text className="mt-1 text-sm text-neutral-500">{item.address}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text className="mb-2 mt-6 text-sm font-medium text-neutral-700">Solicitar como</Text>
      <View className="max-w-xl flex-row gap-2">
        {roleOptions.map((option) => (
          <Pressable
            key={option.id}
            onPress={() => setRole(option.id)}
            className={`flex-1 items-center rounded-full border py-3 ${
              role === option.id ? "border-habitto-brand bg-habitto-brand" : "border-neutral-300 bg-white"
            }`}
          >
            <Text className={`text-sm font-semibold ${role === option.id ? "text-white" : "text-habitto-ink"}`}>
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>
      {!selectedId ? (
        <View className="mt-3 flex-row items-center gap-2">
          <Icon name="info" size={16} color="#9CA3AF" />
          <Text className="text-xs text-neutral-400">Selecciona un domicilio para continuar.</Text>
        </View>
      ) : null}
    </FlowScreen>
  );
}
