import { Button, Text } from "@habitto/ui";

type BrandButtonProps = {
  label: string;
  onPress: () => void;
  tone?: "brand" | "lime" | "outline";
};

function BrandButton({ label, onPress, tone = "brand" }: BrandButtonProps) {
  const surface =
    tone === "lime"
      ? "bg-habitto-lime active:opacity-80"
      : tone === "outline"
        ? "border-neutral-300 bg-white"
        : "bg-habitto-brand active:opacity-90";
  const labelColor =
    tone === "lime" ? "text-habitto-brand" : tone === "outline" ? "text-neutral-900" : "text-white";

  return (
    <Button
      variant={tone === "outline" ? "outline" : "default"}
      onPress={onPress}
      className={`h-14 w-full rounded-full shadow-none ${surface}`}
    >
      <Text className={`text-base font-semibold ${labelColor}`}>{label}</Text>
    </Button>
  );
}

export { BrandButton };
