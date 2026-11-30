/** @jsxImportSource nativewind */
"use client";

import { Logo, Text } from "@habitto/ui";
import { View } from "react-native";

import { Icon, type IconName } from "./icon";

const STEPS = ["Cuenta", "Correo", "Identidad", "Documento", "Captura", "Selfie", "Activación"];

const features: { icon: IconName; label: string; detail: string }[] = [
  { icon: "calendar", label: "Cobros y pagos", detail: "Cuotas, comprobantes y recordatorios." },
  { icon: "chart", label: "Finanzas claras", detail: "Ingresos y egresos del edificio." },
  { icon: "chat", label: "Comunicación directa", detail: "Avisos para residentes y consejo." },
];

type BrandPanelProps = {
  mode: "marketing" | "progress";
  step?: number;
};

function BrandPanel({ mode, step = 1 }: BrandPanelProps) {
  return (
    <View className={`${mode === "progress" ? "w-[380px]" : "flex-1"} justify-between bg-habitto-forest px-12 py-12`}>
      <View>
        <Logo width={168} color="#FFFFFF" />
        {mode === "marketing" ? (
          <View className="mt-16 max-w-md">
            <Text className="text-4xl font-bold leading-[44px] tracking-tight text-white">
              Administra tu edificio en un solo lugar.
            </Text>
            <Text className="mt-4 text-base leading-6 text-white/70">
              Habitto reúne la operación del edificio para quien lo administra.
            </Text>
          </View>
        ) : (
          <View className="mt-14">
            <Text className="text-sm font-semibold uppercase tracking-[2px] text-habitto-lime">Registro</Text>
            <Text className="mt-3 text-3xl font-bold tracking-tight text-white">Cuenta de administrador</Text>
            <Text className="mt-2 text-sm text-white/60">
              Paso {step} de {STEPS.length}
            </Text>
          </View>
        )}
      </View>

      {mode === "progress" ? (
        <View className="gap-3">
          {STEPS.map((label, index) => {
            const number = index + 1;
            const current = number === step;
            const done = number < step;
            return (
              <View key={label} className="flex-row items-center gap-3">
                <View
                  className={`h-7 w-7 items-center justify-center rounded-full ${
                    current || done ? "bg-habitto-lime" : "bg-white/10"
                  }`}
                >
                  {done ? (
                    <Icon name="check" size={14} color="#0C3D2E" />
                  ) : (
                    <Text className={`text-xs font-semibold ${current ? "text-habitto-brand" : "text-white/60"}`}>
                      {number}
                    </Text>
                  )}
                </View>
                <Text className={`text-sm ${current ? "font-semibold text-white" : done ? "text-white/80" : "text-white/45"}`}>
                  {label}
                </Text>
              </View>
            );
          })}
        </View>
      ) : (
        <View className="max-w-md gap-5">
          {features.map((feature) => (
            <View key={feature.label} className="flex-row items-center gap-4">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-white/10">
                <Icon name={feature.icon} size={20} color="#D4FB3A" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-white">{feature.label}</Text>
                <Text className="text-sm text-white/60">{feature.detail}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export { BrandPanel };
