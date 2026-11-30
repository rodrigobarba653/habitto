/** @jsxImportSource nativewind */
"use client";

import { Logo, Text } from "@habitto/ui";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { Pressable, View } from "react-native";
import Svg, { Path } from "react-native-svg";

export function SplashScreen() {
  const router = useRouter();
  const left = useRef(false);

  const continueToWelcome = useCallback(() => {
    if (left.current) {
      return;
    }
    left.current = true;
    router.replace("/welcome");
  }, [router]);

  useEffect(() => {
    const timeout = setTimeout(continueToWelcome, 1800);
    return () => clearTimeout(timeout);
  }, [continueToWelcome]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Continuar"
      className="flex-1 bg-habitto-forest"
      onPress={continueToWelcome}
    >
      <Svg width={520} height={380} viewBox="0 0 520 380" style={{ position: "absolute", top: 0, right: 0 }}>
        <Path d="M520 0H160C160 80 250 130 330 210C390 270 520 320 520 320V0Z" fill="#D4FB3A" />
      </Svg>
      <View className="flex-1 items-center justify-center px-16">
        <Logo width={320} color="#FFFFFF" />
        <Text className="mt-6 text-lg tracking-wide text-white/70">Administración de edificios</Text>
      </View>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: -40,
          bottom: -80,
          width: 280,
          height: 420,
          borderTopLeftRadius: 160,
          borderTopRightRadius: 160,
          backgroundColor: "#345044",
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 160,
          bottom: -100,
          width: 220,
          height: 340,
          borderTopLeftRadius: 120,
          borderTopRightRadius: 120,
          backgroundColor: "#0C3D2E",
        }}
      />
    </Pressable>
  );
}
