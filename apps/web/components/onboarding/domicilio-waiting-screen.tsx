/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";
import { Icon } from "../registration/icon";
import { SpinningHourglass } from "./spinning-hourglass";

function StatusRow({
  label,
  ready,
  readyLabel,
  pendingLabel,
}: {
  label: string;
  ready: boolean;
  readyLabel: string;
  pendingLabel: string;
}) {
  return (
    <View className="flex-row items-center gap-3">
      <View
        className={`h-7 w-7 items-center justify-center rounded-full ${
          ready ? "bg-habitto-coral" : "bg-neutral-200"
        }`}
      >
        {ready ? <Icon name="check" size={14} color="#FFFFFF" /> : null}
      </View>
      <Text className={`flex-1 text-sm ${ready ? "font-semibold text-habitto-ink" : "text-neutral-500"}`}>
        {label}: {ready ? readyLabel : pendingLabel}
      </Text>
    </View>
  );
}

export function DomicilioWaitingScreen() {
  const router = useRouter();
  const { draft, update } = useOnboardingDraft();
  const ready = draft.committeeAccepted && draft.documentsReviewReady;

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <View className="w-full max-w-sm gap-3">
          {!draft.documentsReviewReady ? (
            <BrandButton
              label="Simular: documentos aprobados"
              tone="outline"
              fullWidth
              onPress={() => update({ documentsReviewReady: true })}
            />
          ) : null}
          {!draft.committeeAccepted ? (
            <BrandButton
              label="Simular: comité aceptó"
              tone="outline"
              fullWidth
              onPress={() => update({ committeeAccepted: true })}
            />
          ) : null}
          <BrandButton
            label={ready ? "Continuar a firma" : "Aún en espera…"}
            tone={ready ? "lime" : "brand"}
            fullWidth
            onPress={() => {
              if (!ready) return;
              router.push("/domicilio/contract");
            }}
          />
          <BrandButton
            label="Invitar a alguien más"
            tone="outline"
            fullWidth
            onPress={() => router.push("/domicilio/invite-committee")}
          />
          <BrandButton label="Editar domicilio" tone="outline" fullWidth onPress={() => router.push("/domicilio")} />
        </View>
      }
    >
      <View className="items-center justify-center py-8">
        <SpinningHourglass circleClassName="bg-amber-100" />
        <Text className="mt-8 text-center text-3xl font-bold leading-10 tracking-tight text-habitto-ink">
          En espera de revisión
        </Text>
        <Text className="mt-3 max-w-xl text-center text-base leading-6 text-neutral-500">
          Estamos esperando que se revisen tus documentos del domicilio y/o que{" "}
          {draft.committeeInviteEmail || "el comité"} acepte la invitación. Hasta entonces no se manda a Peibo.
        </Text>
        <View className="mt-8 w-full max-w-md gap-4 rounded-2xl bg-white px-4 py-4">
          <StatusRow
            label="Documentos"
            ready={draft.documentsReviewReady}
            readyLabel="Listos"
            pendingLabel="Pendientes"
          />
          <StatusRow
            label="Comité"
            ready={draft.committeeAccepted}
            readyLabel="Aceptó"
            pendingLabel="Pendiente"
          />
        </View>
      </View>
    </FlowScreen>
  );
}
