/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { View } from "react-native";

import { signupCopy } from "../../features/onboarding/copy";
import { Icon } from "../registration/icon";
import { OutcomeScreen } from "../registration/outcome-screen";

export function SignupRejectedScreen() {
  const router = useRouter();

  return (
    <OutcomeScreen
      railTitle="Verificación negada"
      railDetail="No pudimos validar tu identidad con los datos enviados."
      icon={<Icon name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title={signupCopy.rejected.title}
      body={signupCopy.rejected.body}
      extra={
        <View className="mt-6 w-full max-w-xl gap-2 rounded-2xl bg-white px-4 py-4">
          {signupCopy.rejected.reasons.map((reason) => (
            <Text key={reason} className="text-sm text-neutral-600">
              • {reason}
            </Text>
          ))}
        </View>
      }
      actionLabel="Intentar de nuevo"
      actionTone="brand"
      support
      onAction={() => router.push("/signup/document")}
    />
  );
}
