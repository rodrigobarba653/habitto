/** @jsxImportSource nativewind */
"use client";

import { Button, Text } from "@habitto/ui";

type BrandButtonProps = {
  label: string;
  onPress: () => void;
  tone?: "brand" | "lime" | "outline";
  fullWidth?: boolean;
};

function BrandButton({ label, onPress, tone = "brand", fullWidth = false }: BrandButtonProps) {
  const surface =
    tone === "lime"
      ? "bg-habitto-lime hover:opacity-90 active:opacity-80"
      : tone === "outline"
        ? "border-neutral-300 bg-white hover:bg-neutral-50"
        : "bg-habitto-brand hover:opacity-90 active:opacity-90";
  const labelColor =
    tone === "lime" ? "text-habitto-brand" : tone === "outline" ? "text-neutral-900" : "text-white";

  return (
    <Button
      variant={tone === "outline" ? "outline" : "default"}
      onPress={onPress}
      className={`h-12 rounded-full shadow-none ${fullWidth ? "w-full" : "min-w-[200px] px-8"} ${surface}`}
    >
      <Text className={`text-base font-semibold ${labelColor}`}>{label}</Text>
    </Button>
  );
}

export { BrandButton };
