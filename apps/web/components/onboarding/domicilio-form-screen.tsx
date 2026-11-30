/** @jsxImportSource nativewind */
"use client";

import { Input, Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";

export function DomicilioFormScreen() {
  const router = useRouter();
  const { draft, updateDomicilio } = useOnboardingDraft();
  const [error, setError] = useState("");

  return (
    <FlowScreen
      showProgress={false}
      footer={
        <BrandButton
          label="Enviar a revisión"
          onPress={() => {
            if (!draft.domicilio.name.trim() || !draft.domicilio.address.trim()) {
              setError("Nombre y dirección son obligatorios.");
              return;
            }
            if (!draft.domicilio.proofCaptured) {
              setError("Simula el comprobante de domicilio.");
              return;
            }
            setError("");
            router.push("/domicilio/waiting");
          }}
        />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Alta de domicilio</Text>
      <Text className="mt-2 max-w-xl text-base text-neutral-500">
        Invitación enviada a {draft.committeeInviteEmail || "comité"}. Puedes llenar estos datos mientras esperas. La
        revisión final espera documentos y que el comité acepte.
      </Text>
      <View className="mt-8 max-w-xl gap-5">
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Nombre del domicilio</Text>
          <Input
            value={draft.domicilio.name}
            onChangeText={(name) => updateDomicilio({ name })}
            className="h-12 rounded-xl bg-white text-base"
          />
        </View>
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Dirección</Text>
          <Input
            value={draft.domicilio.address}
            onChangeText={(address) => updateDomicilio({ address })}
            className="h-12 rounded-xl bg-white text-base"
          />
        </View>
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Ubicación</Text>
          <Input
            value={draft.domicilio.location}
            onChangeText={(location) => updateDomicilio({ location })}
            className="h-12 rounded-xl bg-white text-base"
          />
        </View>
        <Pressable
          onPress={() => updateDomicilio({ proofCaptured: true })}
          className={`rounded-2xl border px-4 py-4 ${
            draft.domicilio.proofCaptured
              ? "border-habitto-brand bg-habitto-mist"
              : "border-dashed border-neutral-300 bg-white"
          }`}
        >
          <Text className="text-base font-medium text-habitto-ink">
            {draft.domicilio.proofCaptured
              ? "Comprobante de domicilio listo (demo)"
              : "Simular comprobante de domicilio"}
          </Text>
        </Pressable>
        {error ? <Text className="text-sm text-red-600">{error}</Text> : null}
      </View>
    </FlowScreen>
  );
}
