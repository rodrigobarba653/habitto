/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { Pressable, View } from "react-native";

import { signupCopy } from "../../features/onboarding/copy";
import { BrandButton } from "../registration/brand-button";
import { FlowScreen } from "../registration/flow-screen";
import { SpinningHourglass } from "./spinning-hourglass";

export function SignupReviewingScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <View className="w-full max-w-sm gap-3">
          <Text className="text-center text-xs text-neutral-400">
            Demo: elige un resultado para previsualizar pantallas
          </Text>
          <BrandButton label="Ver aprobado" tone="lime" fullWidth onPress={() => router.push("/signup/approved")} />
          <BrandButton
            label="Ver info adicional"
            tone="outline"
            fullWidth
            onPress={() => router.push("/signup/additional")}
          />
          <BrandButton label="Ver negado" tone="outline" fullWidth onPress={() => router.push("/signup/rejected")} />
        </View>
      }
    >
      <View className="items-center justify-center py-8">
        <SpinningHourglass />
        <Text className="mt-8 text-center text-3xl font-bold leading-10 tracking-tight text-habitto-ink">
          {signupCopy.reviewing.title}
        </Text>
        <Text className="mt-3 text-center text-base leading-6 text-neutral-500">{signupCopy.reviewing.body}</Text>
        <Pressable className="mt-8" onPress={() => router.push("/dev/preview")}>
          <Text className="text-sm font-medium text-habitto-brand">Abrir control de pantallas</Text>
        </Pressable>
      </View>
    </FlowScreen>
  );
}
