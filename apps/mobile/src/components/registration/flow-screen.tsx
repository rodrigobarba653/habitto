import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { useEffect } from "react";
import { BackHandler, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TOTAL_STEPS = 3;

type FlowScreenProps = {
  step?: number;
  showProgress?: boolean;
  /** When false, hide top back and block Android hardware back. Use after irreversible approvals. */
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
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (showBack) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => true);
    return () => sub.remove();
  }, [showBack]);

  return (
    <View
      className="flex-1 bg-habitto-canvas"
      style={{ paddingTop: Math.max(insets.top, 8), paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <StatusBar style="dark" />
      {showBack || showProgress ? (
        <View className="flex-row items-center px-3">
          {showBack ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Regresar"
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center"
            >
              <Ionicons name="chevron-back" size={26} color="#161616" />
            </Pressable>
          ) : (
            <View className="h-11 w-11" />
          )}
          {showProgress ? (
            <View className="ml-1 h-1.5 w-28 overflow-hidden rounded-full bg-black/10">
              <View
                className="h-full rounded-full bg-habitto-lime"
                style={{ width: `${Math.round((step / TOTAL_STEPS) * 100)}%` }}
              />
            </View>
          ) : null}
        </View>
      ) : (
        <View className="h-2" />
      )}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 12 }}
        >
          {children}
        </ScrollView>
        {footer ? <View className="px-6 pt-2">{footer}</View> : null}
      </KeyboardAvoidingView>
    </View>
  );
}

export { FlowScreen };
