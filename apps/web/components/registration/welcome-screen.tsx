/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { View } from "react-native";

import { BrandButton } from "./brand-button";
import { BrandPanel } from "./brand-panel";

export function WelcomeScreen() {
  const router = useRouter();

  return (
    <View className="min-h-0 flex-1 flex-row bg-habitto-canvas">
      <BrandPanel mode="marketing" />
      <View className="flex-1 items-center justify-center bg-habitto-canvas px-12">
        <View className="w-full max-w-sm">
          <Text className="text-sm font-semibold uppercase tracking-[2px] text-habitto-brand">Administradores</Text>
          <Text className="mt-3 text-3xl font-bold tracking-tight text-habitto-ink">Entra a Habitto</Text>
          <Text className="mt-3 text-base leading-6 text-neutral-500">
            Crea la cuenta con la que vas a operar el edificio, o entra si ya la tienes.
          </Text>
          <View className="mt-10 gap-3">
            <BrandButton label="Crear cuenta" fullWidth onPress={() => router.push("/signup/account")} />
            <BrandButton label="Iniciar sesión" tone="outline" fullWidth onPress={() => router.push("/login")} />
          </View>
        </View>
      </View>
    </View>
  );
}
