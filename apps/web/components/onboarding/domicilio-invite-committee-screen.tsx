/** @jsxImportSource nativewind */
"use client";

import { Input, Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";

export function DomicilioInviteCommitteeScreen() {
  const router = useRouter();
  const { draft, update } = useOnboardingDraft();
  const [error, setError] = useState("");

  return (
    <FlowScreen
      showProgress={false}
      footer={
        <BrandButton
          label="Enviar invitación y continuar"
          onPress={() => {
            const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.committeeInviteEmail.trim());
            if (!ok) {
              setError("Introduce un correo válido.");
              return;
            }
            setError("");
            update({ committeeAccepted: false, documentsReviewReady: false });
            router.push("/domicilio");
          }}
        />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Invitar a comité</Text>
      <Text className="mt-2 max-w-xl text-base text-neutral-500">
        Primero mandas la invitación. Después puedes llenar los datos del domicilio mientras la otra persona acepta y
        completa su registro.
      </Text>
      <View className="mt-8 max-w-xl gap-2">
        <Text className="text-sm text-neutral-700">Correo del miembro de comité</Text>
        <Input
          value={draft.committeeInviteEmail}
          onChangeText={(committeeInviteEmail) => update({ committeeInviteEmail })}
          autoCapitalize="none"
          keyboardType="email-address"
          className="h-12 rounded-xl bg-white text-base"
        />
        {error ? <Text className="text-sm text-red-600">{error}</Text> : null}
      </View>
    </FlowScreen>
  );
}
