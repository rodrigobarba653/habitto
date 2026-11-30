/** @jsxImportSource nativewind */
"use client";

import { Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { BrandPanel } from "./brand-panel";
import { Icon } from "./icon";

type FlowScreenProps = {
  step?: number;
  showProgress?: boolean;
  /** When false, hide top back. Use after irreversible approvals / outcomes. */
  showBack?: boolean;
  children: ReactNode;
  footer?: ReactNode;
};

function FlowScreen({
  step = 1,
  showProgress = true,
  showBack = true,
  children,
  footer,
}: FlowScreenProps) {
  const router = useRouter();

  return (
    <View className="min-h-0 flex-1 flex-row bg-habitto-canvas">
      <BrandPanel mode={showProgress ? "progress" : "marketing"} step={step} />
      <View className="min-h-0 flex-1 bg-habitto-canvas">
        <ScrollView
          className="min-h-0 flex-1"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: "center",
            justifyContent: showProgress ? "flex-start" : "center",
          }}
        >
          <View className={`w-full py-8 ${showProgress ? "max-w-[920px] px-10" : "max-w-md px-8"}`}>
            {showBack ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Regresar"
                onPress={() => router.back()}
                className="mb-8 h-10 flex-row items-center gap-1 self-start rounded-full px-2 hover:bg-black/5"
              >
                <Icon name="chevron-back" size={20} color="#161616" />
                <Text className="text-sm font-medium text-habitto-ink">Regresar</Text>
              </Pressable>
            ) : null}
            {children}
            {footer ? <View className="mt-10 flex-row justify-end">{footer}</View> : null}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

export { FlowScreen };
