/** @jsxImportSource nativewind */
"use client";

import { Logo, Text } from "@habitto/ui";
import type { ReactNode } from "react";
import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { BrandButton } from "./brand-button";
import { Icon } from "./icon";

type OutcomeScreenProps = {
  railTitle: string;
  railDetail: string;
  icon: ReactNode;
  circleClassName: string;
  title: string;
  body: string;
  extra?: ReactNode;
  actionLabel: string;
  actionTone?: "brand" | "lime";
  onAction: () => void;
  support?: boolean;
};

function OutcomeScreen({
  railTitle,
  railDetail,
  icon,
  circleClassName,
  title,
  body,
  extra,
  actionLabel,
  actionTone = "lime",
  onAction,
  support = false,
}: OutcomeScreenProps) {
  const [notice, setNotice] = useState("");

  return (
    <View className="min-h-0 flex-1 flex-row bg-habitto-canvas">
      <View className="w-[380px] justify-between bg-habitto-forest px-12 py-12">
        <View>
          <Logo width={168} color="#FFFFFF" />
          <Text className="mt-14 text-sm font-semibold uppercase tracking-[2px] text-habitto-lime">Cuenta</Text>
          <Text className="mt-3 text-3xl font-bold tracking-tight text-white">{railTitle}</Text>
          <Text className="mt-3 text-sm leading-6 text-white/70">{railDetail}</Text>
        </View>
      </View>
      <ScrollView className="min-h-0 flex-1" contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}>
        <View className="w-full max-w-[920px] px-12 py-10">
          <View className="flex-row items-center gap-12">
            <View className={`h-28 w-28 items-center justify-center rounded-full ${circleClassName}`}>{icon}</View>
            <View className="flex-1">
              <Text className="text-4xl font-bold leading-[44px] tracking-tight text-habitto-ink">{title}</Text>
              <Text className="mt-3 max-w-xl text-base leading-6 text-neutral-500">{body}</Text>
              {extra}
              <View className="mt-8 flex-row items-center gap-6">
                <BrandButton label={actionLabel} tone={actionTone} onPress={onAction} />
                {support ? (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setNotice("El soporte se conectará más adelante.")}
                    className="py-2"
                  >
                    <Text className="text-base font-semibold text-habitto-ink">Contactar soporte</Text>
                  </Pressable>
                ) : null}
              </View>
              {notice ? <Text className="mt-3 text-sm text-neutral-500">{notice}</Text> : null}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export { OutcomeScreen };
