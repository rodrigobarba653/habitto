/** @jsxImportSource nativewind */
"use client";

import { usePathname, useRouter } from "next/navigation";
import { Pressable, View } from "react-native";

import { Icon } from "../registration/icon";

/** Temporary control — hide later when outcomes are wired to real KYC. */
export function PreviewFab() {
  const router = useRouter();
  const pathname = usePathname();
  if (pathname?.startsWith("/dev")) {
    return null;
  }

  return (
    <View pointerEvents="box-none" style={{ position: "fixed" as "absolute", bottom: 24, right: 24, zIndex: 50 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Abrir preview de pantallas"
        onPress={() => router.push("/dev/preview")}
        className="h-12 w-12 items-center justify-center rounded-full bg-habitto-brand shadow-lg hover:opacity-90"
      >
        <Icon name="grid" size={22} color="#D4FB3A" />
      </Pressable>
    </View>
  );
}
