/** @jsxImportSource nativewind */
"use client";

import { Input, Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";
import { Icon } from "../registration/icon";

export function SignupAccountScreen() {
  const router = useRouter();
  const { draft, update } = useOnboardingDraft();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function continueSignup() {
    const phoneDigits = draft.phone.replace(/\D/g, "");
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim());
    if (!draft.fullName.trim() || !emailLooksValid || phoneDigits.length < 10 || draft.password.length < 6) {
      setError("Revisa tu nombre, correo, teléfono y contraseña.");
      return;
    }
    setError("");
    router.push("/signup/document");
  }

  return (
    <FlowScreen step={1} footer={<BrandButton label="Continuar" onPress={continueSignup} />}>
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Crea tu cuenta</Text>
      <Text className="mt-2 text-base text-neutral-500">
        Aún no eliges rol. Eso viene después, en acciones iniciales.
      </Text>
      <View className="mt-8 max-w-xl gap-5">
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Nombre completo</Text>
          <Input
            value={draft.fullName}
            onChangeText={(fullName) => update({ fullName })}
            autoComplete="name"
            className="h-12 rounded-xl bg-white text-base"
          />
        </View>
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Correo electrónico</Text>
          <Input
            value={draft.email}
            onChangeText={(email) => update({ email })}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            className="h-12 rounded-xl bg-white text-base"
          />
        </View>
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Teléfono</Text>
          <View className="h-12 flex-row items-center gap-2 rounded-xl border border-input bg-white px-3">
            <Text className="text-base text-habitto-ink">+52</Text>
            <TextInput
              value={draft.phone}
              onChangeText={(phone) => update({ phone })}
              keyboardType="phone-pad"
              className="flex-1 text-base text-habitto-ink outline-none"
            />
          </View>
        </View>
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Contraseña</Text>
          <View className="relative">
            <Input
              value={draft.password}
              onChangeText={(password) => update({ password })}
              secureTextEntry={!showPassword}
              autoComplete="new-password"
              className="h-12 rounded-xl bg-white pr-12 text-base"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              onPress={() => setShowPassword((current) => !current)}
              className="absolute bottom-0 right-3 top-0 justify-center"
            >
              <Icon name={showPassword ? "eye-off" : "eye"} size={22} color="#6B7280" />
            </Pressable>
          </View>
        </View>
        {error ? <Text className="text-sm text-red-600">{error}</Text> : null}
      </View>
    </FlowScreen>
  );
}
