/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { Pressable, View } from "react-native";

import { useOnboardingDraft } from "../../features/onboarding/draft";
import { FlowScreen } from "../registration/flow-screen";
import { Icon, type IconName } from "../registration/icon";

const actions: {
  href: string;
  title: string;
  detail: string;
  icon: IconName;
  role: "administrator" | null;
}[] = [
  {
    href: "/domicilio/invite-committee",
    title: "Dar de alta un domicilio",
    detail: "Primero invitas al comité. Luego llenas el domicilio mientras esperas su aceptación.",
    icon: "home",
    role: "administrator",
  },
  {
    href: "/actions/invite",
    title: "Invitación a domicilio",
    detail: "Revisa invitaciones pendientes. Tu rol depende del tipo de invitación.",
    icon: "mail",
    role: null,
  },
  {
    href: "/actions/search",
    title: "Buscar domicilio",
    detail: "Busca un domicilio registrado y solicita unirte como admin o comité.",
    icon: "search",
    role: null,
  },
];

export function ActionsHubScreen() {
  const router = useRouter();
  const { update } = useOnboardingDraft();

  return (
    <FlowScreen showProgress={false} showBack={false}>
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Acciones iniciales</Text>
      <Text className="mt-2 text-base text-neutral-500">
        Aquí se define tu rol. Todavía no eres admin ni comité hasta que elijas un camino.
      </Text>
      <View className="mt-8 gap-3">
        {actions.map((action) => (
          <Pressable
            key={action.href}
            accessibilityRole="button"
            onPress={() => {
              if (action.role) {
                update({ role: action.role });
              }
              router.push(action.href);
            }}
            className="flex-row items-start gap-4 rounded-2xl border border-neutral-200 bg-white px-4 py-4 hover:border-habitto-brand"
          >
            <View className="h-12 w-12 items-center justify-center rounded-full bg-habitto-mist">
              <Icon name={action.icon} size={22} color="#0C3D2E" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-habitto-ink">{action.title}</Text>
              <Text className="mt-1 text-sm leading-5 text-neutral-500">{action.detail}</Text>
            </View>
            <Icon name="chevron-forward" size={18} color="#9CA3AF" />
          </Pressable>
        ))}
      </View>
    </FlowScreen>
  );
}
