/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";
import { Icon } from "../registration/icon";

export function DomicilioContractScreen() {
  const router = useRouter();
  const [accepted, setAccepted] = useState(false);

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <View className="flex-row gap-3">
          <BrandButton
            label="Simular firma negada"
            tone="outline"
            onPress={() => router.push("/domicilio/contract-rejected")}
          />
          <BrandButton
            label="Firmar contrato"
            onPress={() => {
              if (!accepted) return;
              router.push("/domicilio/buildings");
            }}
          />
        </View>
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Firma de contrato</Text>
      <Text className="mt-2 max-w-xl text-base text-neutral-500">
        Disponible porque el comité ya aceptó. Aquí se habilita la apertura de cuenta Peibo a nombre del domicilio.
      </Text>
      <View className="mt-8 max-w-xl rounded-2xl bg-white px-4 py-5">
        <Text className="text-sm leading-6 text-neutral-600">
          Contrato demo de administración Habitto para el domicilio. En producción aquí irá la firma electrónica real.
        </Text>
      </View>
      <Pressable onPress={() => setAccepted((v) => !v)} className="mt-6 flex-row items-center gap-3">
        <View
          className={`h-6 w-6 items-center justify-center rounded-md border ${
            accepted ? "border-habitto-brand bg-habitto-brand" : "border-neutral-300 bg-white"
          }`}
        >
          {accepted ? <Icon name="check" size={14} color="#FFFFFF" /> : null}
        </View>
        <Text className="flex-1 text-sm text-habitto-ink">Acepto los términos del contrato</Text>
      </Pressable>
      {!accepted ? (
        <Text className="mt-3 text-xs text-neutral-400">Acepta los términos para firmar.</Text>
      ) : null}
    </FlowScreen>
  );
}
